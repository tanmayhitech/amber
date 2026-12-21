-- 0009_atomic_rpcs.sql
-- Atomic commerce transactions executed strictly with service_role privileges.
-- Integer paise math, deterministic lock ordering, idempotency, webhook-first capture,
-- pending-order expiry via pg_cron, returns/RTO credit notes, and safe stock adjustment.

-- FY-aware sequential invoice generator (e.g., FY26-27/00001). Never hardcode years.
CREATE OR REPLACE FUNCTION public.next_invoice_number(p_ts timestamptz DEFAULT now())
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_fy text := public.current_fy_label(p_ts);
  v_seq integer;
BEGIN
  INSERT INTO public.invoice_sequences (fy_label, last_number)
  VALUES (v_fy, 1)
  ON CONFLICT (fy_label) DO UPDATE
    SET last_number = public.invoice_sequences.last_number + 1,
        updated_at = now()
  RETURNING last_number INTO v_seq;

  RETURN format('%s/%s', v_fy, lpad(v_seq::text, 5, '0'));
END;
$$;

CREATE OR REPLACE FUNCTION public.next_credit_note_number(p_ts timestamptz DEFAULT now())
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_fy text := public.current_fy_label(p_ts);
  v_seq integer;
BEGIN
  INSERT INTO public.credit_note_sequences (fy_label, last_number)
  VALUES (v_fy, 1)
  ON CONFLICT (fy_label) DO UPDATE
    SET last_number = public.credit_note_sequences.last_number + 1,
        updated_at = now()
  RETURNING last_number INTO v_seq;

  RETURN format('CN-%s/%s', v_fy, lpad(v_seq::text, 5, '0'));
END;
$$;

-- 1. Atomic order creation with coupon redemption & deterministic variant FOR UPDATE lock order.
CREATE OR REPLACE FUNCTION public.create_order_atomic(
  p_idempotency_key text,
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_customer_gstin text,
  p_shipping_address jsonb,
  p_place_of_supply_state text,
  p_items jsonb,
  p_coupon_code text DEFAULT NULL,
  p_shipping_paise bigint DEFAULT 0,
  p_expiry_minutes integer DEFAULT 20,
  p_seller_state_code text DEFAULT '09',
  p_gst_inclusive boolean DEFAULT true
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_existing public.orders%ROWTYPE;
  v_order_id uuid;
  v_order_number text;
  v_rec record;
  v_subtotal_paise bigint := 0;
  v_discount_paise bigint := 0;
  v_taxable_total_paise bigint := 0;
  v_tax_total_paise bigint := 0;
  v_cgst_paise bigint := 0;
  v_sgst_paise bigint := 0;
  v_igst_paise bigint := 0;
  v_total_paise bigint := 0;
  v_coupon public.coupons%ROWTYPE;
  v_coupon_id uuid := NULL;
  v_applied_coupon_code text := NULL;
  v_customer_used integer;
  v_line_total bigint;
  v_line_taxable bigint;
  v_line_tax bigint;
  v_effective_amount bigint;
  v_is_intra_state boolean;
  v_item_count integer;
BEGIN
  IF p_idempotency_key IS NULL OR btrim(p_idempotency_key) = '' THEN
    RAISE EXCEPTION 'IDEMPOTENCY_KEY_REQUIRED' USING ERRCODE = '22023';
  END IF;

  -- Idempotency short-circuit
  SELECT * INTO v_existing
  FROM public.orders
  WHERE idempotency_key = p_idempotency_key;

  IF FOUND THEN
    RETURN jsonb_build_object(
      'order_id', v_existing.id,
      'order_number', v_existing.order_number,
      'status', v_existing.status,
      'subtotal_paise', v_existing.subtotal_paise,
      'discount_paise', v_existing.discount_paise,
      'shipping_paise', v_existing.shipping_paise,
      'tax_paise', v_existing.tax_paise,
      'total_paise', v_existing.total_paise,
      'expires_at', v_existing.expires_at,
      'idempotent_replay', true
    );
  END IF;

  IF p_shipping_paise < 0 THEN
    RAISE EXCEPTION 'INVALID_SHIPPING_FEE' USING ERRCODE = '22023';
  END IF;

  SELECT COUNT(*) INTO v_item_count FROM jsonb_array_elements(p_items);
  IF v_item_count = 0 THEN
    RAISE EXCEPTION 'EMPTY_CART' USING ERRCODE = '22023';
  END IF;

  -- Lock inventory rows in deterministic ascending variant_id order (prevents deadlocks).
  FOR v_rec IN
    WITH agg AS (
      SELECT
        (elem ->> 'variant_id')::uuid AS variant_id,
        SUM((elem ->> 'quantity')::integer)::integer AS qty
      FROM jsonb_array_elements(p_items) AS elem
      GROUP BY 1
    )
    SELECT
      a.variant_id,
      a.qty,
      v.product_id,
      v.sku,
      v.title AS variant_title,
      v.price_paise,
      v.is_active AS variant_active,
      p.name AS product_name,
      p.status AS product_status,
      p.hsn_code,
      p.gst_rate_bps,
      i.quantity_on_hand,
      i.quantity_reserved
    FROM agg a
    JOIN public.product_variants v ON v.id = a.variant_id
    JOIN public.products p ON p.id = v.product_id
    JOIN public.inventory_items i ON i.variant_id = a.variant_id
    ORDER BY a.variant_id ASC
    FOR UPDATE OF i
  LOOP
    IF v_rec.qty <= 0 OR v_rec.qty > 50 THEN
      RAISE EXCEPTION 'INVALID_QUANTITY:%', v_rec.variant_id USING ERRCODE = '22023';
    END IF;
    IF v_rec.product_status IS DISTINCT FROM 'published' OR v_rec.variant_active IS DISTINCT FROM true THEN
      RAISE EXCEPTION 'VARIANT_UNAVAILABLE:%', v_rec.variant_id USING ERRCODE = 'P0001';
    END IF;
    IF (v_rec.quantity_on_hand - v_rec.quantity_reserved) < v_rec.qty THEN
      RAISE EXCEPTION 'INSUFFICIENT_STOCK:%', v_rec.sku USING ERRCODE = 'P0001';
    END IF;
    v_subtotal_paise := v_subtotal_paise + (v_rec.price_paise * v_rec.qty);
  END LOOP;

  -- Reject if any requested variant_id was missing from catalog/inventory.
  IF (
    SELECT COUNT(DISTINCT (elem ->> 'variant_id')::uuid)
    FROM jsonb_array_elements(p_items) elem
  ) <> (
    SELECT COUNT(*)
    FROM (
      SELECT DISTINCT (elem ->> 'variant_id')::uuid AS variant_id
      FROM jsonb_array_elements(p_items) elem
    ) d
    JOIN public.product_variants v ON v.id = d.variant_id
    JOIN public.inventory_items i ON i.variant_id = d.variant_id
  ) THEN
    RAISE EXCEPTION 'VARIANT_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  -- Validate & lock coupon inside the exact same transaction (no public redeem endpoint).
  IF p_coupon_code IS NOT NULL AND btrim(p_coupon_code) <> '' THEN
    SELECT * INTO v_coupon
    FROM public.coupons
    WHERE LOWER(code) = LOWER(btrim(p_coupon_code))
    FOR UPDATE;

    IF NOT FOUND OR v_coupon.is_active IS DISTINCT FROM true THEN
      RAISE EXCEPTION 'COUPON_INVALID' USING ERRCODE = 'P0001';
    END IF;
    IF v_coupon.starts_at IS NOT NULL AND now() < v_coupon.starts_at THEN
      RAISE EXCEPTION 'COUPON_INVALID' USING ERRCODE = 'P0001';
    END IF;
    IF v_coupon.ends_at IS NOT NULL AND now() > v_coupon.ends_at THEN
      RAISE EXCEPTION 'COUPON_INVALID' USING ERRCODE = 'P0001';
    END IF;
    IF v_coupon.usage_limit IS NOT NULL AND v_coupon.used_count >= v_coupon.usage_limit THEN
      RAISE EXCEPTION 'COUPON_INVALID' USING ERRCODE = 'P0001';
    END IF;
    IF v_subtotal_paise < v_coupon.min_order_paise THEN
      RAISE EXCEPTION 'COUPON_MIN_ORDER_NOT_MET' USING ERRCODE = 'P0001';
    END IF;

    SELECT COUNT(*) INTO v_customer_used
    FROM public.coupon_redemptions
    WHERE coupon_id = v_coupon.id
      AND LOWER(customer_email) = LOWER(btrim(p_customer_email))
      AND status = 'applied';

    IF v_customer_used >= v_coupon.per_customer_limit THEN
      RAISE EXCEPTION 'COUPON_CUSTOMER_LIMIT' USING ERRCODE = 'P0001';
    END IF;

    IF v_coupon.discount_type = 'percentage' THEN
      v_discount_paise := round((v_subtotal_paise * v_coupon.discount_value)::numeric / 100)::bigint;
      IF v_coupon.max_discount_paise IS NOT NULL AND v_discount_paise > v_coupon.max_discount_paise THEN
        v_discount_paise := v_coupon.max_discount_paise;
      END IF;
    ELSE
      v_discount_paise := v_coupon.discount_value;
    END IF;
    IF v_discount_paise > v_subtotal_paise THEN
      v_discount_paise := v_subtotal_paise;
    END IF;

    v_coupon_id := v_coupon.id;
    v_applied_coupon_code := v_coupon.code;
  END IF;

  -- Generate readable order number
  v_order_number := format('GI-%s-%s', to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYMMDD'), upper(substring(encode(gen_random_bytes(3), 'hex') FROM 1 FOR 6)));

  INSERT INTO public.orders (
    order_number, idempotency_key, customer_name, customer_email, customer_phone,
    customer_gstin, shipping_address_json, place_of_supply_state, status, currency,
    subtotal_paise, discount_paise, shipping_paise, tax_paise, cgst_paise, sgst_paise, igst_paise,
    total_paise, coupon_code, expires_at
  ) VALUES (
    v_order_number, p_idempotency_key, btrim(p_customer_name), lower(btrim(p_customer_email)),
    btrim(p_customer_phone), NULLIF(upper(btrim(COALESCE(p_customer_gstin, ''))), ''),
    p_shipping_address, btrim(p_place_of_supply_state), 'pending', 'INR',
    v_subtotal_paise, v_discount_paise, p_shipping_paise, 0, 0, 0, 0,
    0, v_applied_coupon_code, now() + make_interval(mins => p_expiry_minutes)
  ) RETURNING id INTO v_order_id;

  v_is_intra_state := btrim(p_place_of_supply_state) = btrim(p_seller_state_code);

  -- Insert order_items snapshots, reserve stock, append inventory_movements, accumulate GST.
  FOR v_rec IN
    WITH agg AS (
      SELECT
        (elem ->> 'variant_id')::uuid AS variant_id,
        SUM((elem ->> 'quantity')::integer)::integer AS qty
      FROM jsonb_array_elements(p_items) AS elem
      GROUP BY 1
    )
    SELECT
      a.variant_id,
      a.qty,
      v.product_id,
      v.sku,
      v.title AS variant_title,
      v.price_paise,
      p.name AS product_name,
      p.hsn_code,
      p.gst_rate_bps
    FROM agg a
    JOIN public.product_variants v ON v.id = a.variant_id
    JOIN public.products p ON p.id = v.product_id
    ORDER BY a.variant_id ASC
  LOOP
    v_line_total := v_rec.price_paise * v_rec.qty;
    v_effective_amount := CASE
      WHEN v_subtotal_paise > 0 THEN
        v_line_total - round((v_discount_paise::numeric * v_line_total) / v_subtotal_paise)::bigint
      ELSE v_line_total
    END;

    IF p_gst_inclusive THEN
      v_line_taxable := round((v_effective_amount::numeric * 10000) / (10000 + v_rec.gst_rate_bps))::bigint;
      v_line_tax := v_effective_amount - v_line_taxable;
    ELSE
      v_line_taxable := v_effective_amount;
      v_line_tax := round((v_effective_amount::numeric * v_rec.gst_rate_bps) / 10000)::bigint;
    END IF;

    v_taxable_total_paise := v_taxable_total_paise + v_line_taxable;
    v_tax_total_paise := v_tax_total_paise + v_line_tax;

    INSERT INTO public.order_items (
      order_id, product_id, variant_id, product_name_snapshot, variant_title_snapshot,
      sku_snapshot, hsn_code_snapshot, gst_rate_bps_snapshot, unit_price_paise,
      quantity, line_total_paise, taxable_paise, tax_paise
    ) VALUES (
      v_order_id, v_rec.product_id, v_rec.variant_id, v_rec.product_name, v_rec.variant_title,
      v_rec.sku, v_rec.hsn_code, v_rec.gst_rate_bps, v_rec.price_paise,
      v_rec.qty, v_line_total, v_line_taxable, v_line_tax
    );

    UPDATE public.inventory_items
    SET quantity_reserved = quantity_reserved + v_rec.qty
    WHERE variant_id = v_rec.variant_id;

    INSERT INTO public.inventory_movements (
      variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id
    ) VALUES (
      v_rec.variant_id, 'reserve', 0, v_rec.qty, 'Order stock reservation', 'order', v_order_id
    );
  END LOOP;

  IF v_is_intra_state THEN
    v_cgst_paise := v_tax_total_paise / 2;
    v_sgst_paise := v_tax_total_paise - v_cgst_paise;
    v_igst_paise := 0;
  ELSE
    v_cgst_paise := 0;
    v_sgst_paise := 0;
    v_igst_paise := v_tax_total_paise;
  END IF;

  v_total_paise := CASE
    WHEN p_gst_inclusive THEN (v_subtotal_paise - v_discount_paise) + p_shipping_paise
    ELSE (v_subtotal_paise - v_discount_paise) + v_tax_total_paise + p_shipping_paise
  END;

  UPDATE public.orders
  SET tax_paise = v_tax_total_paise,
      cgst_paise = v_cgst_paise,
      sgst_paise = v_sgst_paise,
      igst_paise = v_igst_paise,
      total_paise = v_total_paise
  WHERE id = v_order_id;

  IF v_coupon_id IS NOT NULL THEN
    INSERT INTO public.coupon_redemptions (coupon_id, order_id, customer_email, discount_paise, status)
    VALUES (v_coupon_id, v_order_id, lower(btrim(p_customer_email)), v_discount_paise, 'applied');

    UPDATE public.coupons
    SET used_count = used_count + 1
    WHERE id = v_coupon_id;
  END IF;

  RETURN jsonb_build_object(
    'order_id', v_order_id,
    'order_number', v_order_number,
    'status', 'pending',
    'subtotal_paise', v_subtotal_paise,
    'discount_paise', v_discount_paise,
    'shipping_paise', p_shipping_paise,
    'tax_paise', v_tax_total_paise,
    'cgst_paise', v_cgst_paise,
    'sgst_paise', v_sgst_paise,
    'igst_paise', v_igst_paise,
    'total_paise', v_total_paise,
    'expires_at', now() + make_interval(mins => p_expiry_minutes),
    'idempotent_replay', false
  );
END;
$$;

-- 2. Webhook-first idempotent payment capture (shared by /verify and /webhook).
CREATE OR REPLACE FUNCTION public.capture_payment_atomic(
  p_order_id uuid,
  p_event_id text,
  p_event_type text,
  p_provider_order_id text,
  p_provider_payment_id text,
  p_razorpay_signature text,
  p_amount_paise bigint,
  p_currency text,
  p_method text,
  p_payload_hash text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order public.orders%ROWTYPE;
  v_item record;
  v_invoice_number text;
BEGIN
  IF p_currency IS DISTINCT FROM 'INR' THEN
    RAISE EXCEPTION 'CURRENCY_MISMATCH' USING ERRCODE = 'P0001';
  END IF;

  -- Deduplicate webhook events atomically.
  IF p_event_id IS NOT NULL AND btrim(p_event_id) <> '' THEN
    INSERT INTO public.webhook_events (event_id, provider, event_type, order_id, payload_hash)
    VALUES (p_event_id, 'razorpay', COALESCE(p_event_type, 'payment.captured'), p_order_id, COALESCE(p_payload_hash, ''))
    ON CONFLICT (event_id) DO NOTHING;

    IF NOT FOUND THEN
      RETURN jsonb_build_object('status', 'already_processed', 'event_id', p_event_id);
    END IF;
  END IF;

  SELECT * INTO v_order
  FROM public.orders
  WHERE id = p_order_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'ORDER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  IF v_order.status IN ('paid', 'packed', 'shipped', 'delivered') THEN
    RETURN jsonb_build_object('status', 'already_paid', 'order_id', v_order.id, 'invoice_number', v_order.invoice_number);
  END IF;

  IF v_order.status IN ('cancelled', 'refunded', 'expired', 'returned', 'rto') THEN
    RAISE EXCEPTION 'ORDER_NOT_CAPTURABLE:%', v_order.status USING ERRCODE = 'P0001';
  END IF;

  IF v_order.total_paise IS DISTINCT FROM p_amount_paise THEN
    RAISE EXCEPTION 'AMOUNT_MISMATCH' USING ERRCODE = 'P0001';
  END IF;

  -- Convert reserved stock into committed sale in deterministic order.
  FOR v_item IN
    SELECT variant_id, quantity
    FROM public.order_items
    WHERE order_id = v_order.id
    ORDER BY variant_id ASC
  LOOP
    PERFORM 1 FROM public.inventory_items WHERE variant_id = v_item.variant_id FOR UPDATE;

    UPDATE public.inventory_items
    SET quantity_on_hand = quantity_on_hand - v_item.quantity,
        quantity_reserved = quantity_reserved - v_item.quantity
    WHERE variant_id = v_item.variant_id;

    INSERT INTO public.inventory_movements (
      variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id
    ) VALUES (
      v_item.variant_id, 'sale_commit', -v_item.quantity, -v_item.quantity, 'Payment captured', 'order', v_order.id
    );
  END LOOP;

  v_invoice_number := COALESCE(v_order.invoice_number, public.next_invoice_number(now()));

  INSERT INTO public.payment_transactions (
    order_id, provider, provider_order_id, provider_payment_id, razorpay_signature,
    amount_paise, currency, status, method
  ) VALUES (
    v_order.id, 'razorpay', p_provider_order_id, p_provider_payment_id, p_razorpay_signature,
    p_amount_paise, 'INR', 'captured', p_method
  )
  ON CONFLICT (provider_payment_id) DO NOTHING;

  UPDATE public.orders
  SET status = 'paid',
      paid_at = now(),
      invoice_number = v_invoice_number
  WHERE id = v_order.id;

  INSERT INTO public.audit_logs (action, entity_type, entity_id, before_json, after_json)
  VALUES (
    'order.payment_captured',
    'order',
    v_order.id::text,
    jsonb_build_object('status', v_order.status),
    jsonb_build_object('status', 'paid', 'invoice_number', v_invoice_number, 'provider_payment_id', p_provider_payment_id)
  );

  RETURN jsonb_build_object(
    'status', 'captured',
    'order_id', v_order.id,
    'order_number', v_order.order_number,
    'invoice_number', v_invoice_number
  );
END;
$$;

-- 3. Cancel pending/paid orders (NEVER shipped/delivered — use process_return_atomic).
CREATE OR REPLACE FUNCTION public.cancel_order_atomic(
  p_order_id uuid,
  p_reason text,
  p_actor_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order public.orders%ROWTYPE;
  v_item record;
  v_redemption record;
BEGIN
  SELECT * INTO v_order FROM public.orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'ORDER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  IF v_order.status = 'cancelled' THEN
    RETURN jsonb_build_object('status', 'already_cancelled', 'order_id', v_order.id);
  END IF;
  IF v_order.status NOT IN ('pending', 'paid') THEN
    RAISE EXCEPTION 'INVALID_CANCEL_STATE:%', v_order.status USING ERRCODE = 'P0001';
  END IF;

  FOR v_item IN
    SELECT variant_id, quantity FROM public.order_items WHERE order_id = v_order.id ORDER BY variant_id ASC
  LOOP
    PERFORM 1 FROM public.inventory_items WHERE variant_id = v_item.variant_id FOR UPDATE;
    IF v_order.status = 'pending' THEN
      UPDATE public.inventory_items SET quantity_reserved = quantity_reserved - v_item.quantity WHERE variant_id = v_item.variant_id;
      INSERT INTO public.inventory_movements (variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id, actor_id)
      VALUES (v_item.variant_id, 'release', 0, -v_item.quantity, COALESCE(p_reason, 'Order cancelled'), 'order', v_order.id, p_actor_id);
    ELSE
      UPDATE public.inventory_items SET quantity_on_hand = quantity_on_hand + v_item.quantity WHERE variant_id = v_item.variant_id;
      INSERT INTO public.inventory_movements (variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id, actor_id)
      VALUES (v_item.variant_id, 'restock', v_item.quantity, 0, COALESCE(p_reason, 'Paid order cancelled'), 'order', v_order.id, p_actor_id);
    END IF;
  END LOOP;

  FOR v_redemption IN
    SELECT id, coupon_id FROM public.coupon_redemptions WHERE order_id = v_order.id AND status = 'applied'
  LOOP
    UPDATE public.coupon_redemptions SET status = 'released' WHERE id = v_redemption.id;
    UPDATE public.coupons SET used_count = GREATEST(0, used_count - 1) WHERE id = v_redemption.coupon_id;
  END LOOP;

  UPDATE public.orders SET status = 'cancelled', cancelled_at = now() WHERE id = v_order.id;

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, before_json, after_json)
  VALUES (
    p_actor_id, 'order.cancelled', 'order', v_order.id::text,
    jsonb_build_object('status', v_order.status),
    jsonb_build_object('status', 'cancelled', 'reason', p_reason)
  );

  RETURN jsonb_build_object('status', 'cancelled', 'order_id', v_order.id);
END;
$$;

-- 4. Expire unpaid pending orders (called every 15 min by pg_cron / cron API).
CREATE OR REPLACE FUNCTION public.expire_pending_orders_atomic(p_limit integer DEFAULT 100)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order_id uuid;
  v_item record;
  v_redemption record;
  v_count integer := 0;
BEGIN
  FOR v_order_id IN
    SELECT id
    FROM public.orders
    WHERE status = 'pending' AND expires_at <= now()
    ORDER BY expires_at ASC
    LIMIT p_limit
    FOR UPDATE SKIP LOCKED
  LOOP
    FOR v_item IN
      SELECT variant_id, quantity FROM public.order_items WHERE order_id = v_order_id ORDER BY variant_id ASC
    LOOP
      PERFORM 1 FROM public.inventory_items WHERE variant_id = v_item.variant_id FOR UPDATE;
      UPDATE public.inventory_items SET quantity_reserved = GREATEST(0, quantity_reserved - v_item.quantity) WHERE variant_id = v_item.variant_id;
      INSERT INTO public.inventory_movements (variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id)
      VALUES (v_item.variant_id, 'release', 0, -v_item.quantity, 'Unpaid pending order expired', 'order', v_order_id);
    END LOOP;

    FOR v_redemption IN
      SELECT id, coupon_id FROM public.coupon_redemptions WHERE order_id = v_order_id AND status = 'applied'
    LOOP
      UPDATE public.coupon_redemptions SET status = 'released' WHERE id = v_redemption.id;
      UPDATE public.coupons SET used_count = GREATEST(0, used_count - 1) WHERE id = v_redemption.coupon_id;
    END LOOP;

    UPDATE public.orders SET status = 'expired' WHERE id = v_order_id;
    v_count := v_count + 1;
  END LOOP;

  RETURN v_count;
END;
$$;

-- 5. Returns / Courier RTO restock + sequential GST Credit Note.
CREATE OR REPLACE FUNCTION public.process_return_atomic(
  p_order_id uuid,
  p_target_status text, -- 'rto' or 'returned'
  p_restock boolean,
  p_reason text,
  p_actor_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_order public.orders%ROWTYPE;
  v_item record;
  v_cn_number text;
  v_movement_type text;
BEGIN
  IF p_target_status NOT IN ('rto', 'returned') THEN
    RAISE EXCEPTION 'INVALID_RETURN_STATUS' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_order FROM public.orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'ORDER_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  IF p_target_status = 'rto' AND v_order.status IS DISTINCT FROM 'shipped' THEN
    RAISE EXCEPTION 'RTO_REQUIRES_SHIPPED_STATE' USING ERRCODE = 'P0001';
  END IF;
  IF p_target_status = 'returned' AND v_order.status IS DISTINCT FROM 'delivered' THEN
    RAISE EXCEPTION 'RETURN_REQUIRES_DELIVERED_STATE' USING ERRCODE = 'P0001';
  END IF;

  v_movement_type := CASE WHEN p_target_status = 'rto' THEN 'rto_restock' ELSE 'return_restock' END;

  IF p_restock THEN
    FOR v_item IN
      SELECT variant_id, quantity FROM public.order_items WHERE order_id = v_order.id ORDER BY variant_id ASC
    LOOP
      PERFORM 1 FROM public.inventory_items WHERE variant_id = v_item.variant_id FOR UPDATE;
      UPDATE public.inventory_items SET quantity_on_hand = quantity_on_hand + v_item.quantity WHERE variant_id = v_item.variant_id;
      INSERT INTO public.inventory_movements (variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, reference_id, actor_id)
      VALUES (v_item.variant_id, v_movement_type, v_item.quantity, 0, COALESCE(p_reason, p_target_status), 'order', v_order.id, p_actor_id);
    END LOOP;
  END IF;

  v_cn_number := public.next_credit_note_number(now());

  INSERT INTO public.credit_notes (
    credit_note_number, order_id, reason, taxable_paise, tax_paise, total_paise, actor_id
  ) VALUES (
    v_cn_number, v_order.id, CASE WHEN p_target_status = 'rto' THEN 'rto' ELSE 'return' END,
    GREATEST(0, v_order.total_paise - v_order.tax_paise), v_order.tax_paise, v_order.total_paise, p_actor_id
  );

  UPDATE public.orders SET status = p_target_status WHERE id = v_order.id;

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, before_json, after_json)
  VALUES (
    p_actor_id, 'order.' || p_target_status, 'order', v_order.id::text,
    jsonb_build_object('status', v_order.status),
    jsonb_build_object('status', p_target_status, 'credit_note_number', v_cn_number, 'restocked', p_restock)
  );

  RETURN jsonb_build_object('status', p_target_status, 'order_id', v_order.id, 'credit_note_number', v_cn_number);
END;
$$;

-- 6. Safe admin stock adjustment (enforces quantity_on_hand >= quantity_reserved).
CREATE OR REPLACE FUNCTION public.adjust_inventory_atomic(
  p_variant_id uuid,
  p_on_hand_delta integer,
  p_reason text,
  p_actor_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_inv public.inventory_items%ROWTYPE;
  v_new_on_hand integer;
BEGIN
  SELECT * INTO v_inv FROM public.inventory_items WHERE variant_id = p_variant_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVENTORY_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;
  v_new_on_hand := v_inv.quantity_on_hand + p_on_hand_delta;
  IF v_new_on_hand < v_inv.quantity_reserved THEN
    RAISE EXCEPTION 'ADJUSTMENT_BELOW_RESERVED' USING ERRCODE = 'P0001';
  END IF;

  UPDATE public.inventory_items SET quantity_on_hand = v_new_on_hand WHERE variant_id = p_variant_id;

  INSERT INTO public.inventory_movements (
    variant_id, movement_type, on_hand_delta, reserved_delta, reason, reference_type, actor_id
  ) VALUES (
    p_variant_id,
    CASE WHEN p_on_hand_delta > 0 THEN 'restock' ELSE 'adjustment' END,
    p_on_hand_delta, 0, COALESCE(p_reason, 'Admin adjustment'), 'admin_adjustment', p_actor_id
  );

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, before_json, after_json)
  VALUES (
    p_actor_id, 'inventory.adjusted', 'variant', p_variant_id::text,
    jsonb_build_object('quantity_on_hand', v_inv.quantity_on_hand),
    jsonb_build_object('quantity_on_hand', v_new_on_hand, 'reason', p_reason)
  );

  RETURN jsonb_build_object('variant_id', p_variant_id, 'quantity_on_hand', v_new_on_hand, 'quantity_reserved', v_inv.quantity_reserved);
END;
$$;

-- Restrict execution of all financial/atomic RPCs strictly to server service_role.
REVOKE ALL ON FUNCTION public.next_invoice_number(timestamptz) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.next_credit_note_number(timestamptz) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.create_order_atomic(text, text, text, text, text, jsonb, text, jsonb, text, bigint, integer, text, boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.capture_payment_atomic(uuid, text, text, text, text, text, bigint, text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cancel_order_atomic(uuid, text, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.expire_pending_orders_atomic(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.process_return_atomic(uuid, text, boolean, text, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.adjust_inventory_atomic(uuid, integer, text, uuid) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.next_invoice_number(timestamptz) TO service_role;
GRANT EXECUTE ON FUNCTION public.next_credit_note_number(timestamptz) TO service_role;
GRANT EXECUTE ON FUNCTION public.create_order_atomic(text, text, text, text, text, jsonb, text, jsonb, text, bigint, integer, text, boolean) TO service_role;
GRANT EXECUTE ON FUNCTION public.capture_payment_atomic(uuid, text, text, text, text, text, bigint, text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.cancel_order_atomic(uuid, text, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.expire_pending_orders_atomic(integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.process_return_atomic(uuid, text, boolean, text, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.adjust_inventory_atomic(uuid, integer, text, uuid) TO service_role;

-- Schedule pg_cron job every 15 minutes where pg_cron is installed (Supabase cloud free tier+).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.schedule(
      'gatimaan-expire-pending-orders',
      '*/15 * * * *',
      $job$SELECT public.expire_pending_orders_atomic(100);$job$
    );
  END IF;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Skipping pg_cron schedule setup: %', SQLERRM;
END;
$$;
