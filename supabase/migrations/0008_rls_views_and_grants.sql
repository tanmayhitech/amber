-- 0008_rls_views_and_grants.sql
-- Enable RLS on 100% of tables, create safe public views hiding private fields,
-- and enforce strict least-privilege grants matching docs/DATABASE.md.

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_note_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupon_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.home_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Revoke broad table defaults from anon so public reads flow strictly through safe views.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;

-- Staff policies: catalog/ops/owner
CREATE POLICY categories_staff_read ON public.categories FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY categories_staff_write ON public.categories FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['catalog', 'owner']));

CREATE POLICY products_staff_read ON public.products FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY products_staff_write ON public.products FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['catalog', 'owner']));

CREATE POLICY variants_staff_read ON public.product_variants FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY variants_staff_write ON public.product_variants FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['catalog', 'owner']));

CREATE POLICY images_staff_read ON public.product_images FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY images_staff_write ON public.product_images FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['catalog', 'owner']));

CREATE POLICY inventory_staff_read ON public.inventory_items FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY inventory_movements_staff_read ON public.inventory_movements FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));

CREATE POLICY customers_staff_read ON public.customers FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY customers_self_read ON public.customers FOR SELECT
  TO authenticated USING (auth_user_id = auth.uid());

CREATE POLICY addresses_self_all ON public.addresses FOR ALL
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.customers c WHERE c.id = addresses.customer_id AND c.auth_user_id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.customers c WHERE c.id = addresses.customer_id AND c.auth_user_id = auth.uid())
  );

CREATE POLICY orders_staff_read ON public.orders FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY orders_self_read ON public.orders FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.customers c WHERE c.id = orders.customer_id AND c.auth_user_id = auth.uid())
  );

CREATE POLICY order_items_staff_read ON public.order_items FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY order_items_self_read ON public.order_items FOR SELECT
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      JOIN public.customers c ON c.id = o.customer_id
      WHERE o.id = order_items.order_id AND c.auth_user_id = auth.uid()
    )
  );

CREATE POLICY payment_tx_staff_read ON public.payment_transactions FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY refunds_staff_read ON public.refunds FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY credit_notes_staff_read ON public.credit_notes FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY shipments_staff_read ON public.shipments FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));

CREATE POLICY coupons_staff_manage ON public.coupons FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['ops', 'owner']));
CREATE POLICY coupon_redemptions_staff_read ON public.coupon_redemptions FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));

CREATE POLICY store_settings_staff_read ON public.store_settings FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY store_settings_owner_write ON public.store_settings FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['owner']))
  WITH CHECK (public.has_staff_role(ARRAY['owner']));

CREATE POLICY home_blocks_staff_read ON public.home_blocks FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'ops', 'owner']));
CREATE POLICY home_blocks_staff_write ON public.home_blocks FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['catalog', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['catalog', 'owner']));

CREATE POLICY inquiries_staff_manage ON public.inquiries FOR ALL
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']))
  WITH CHECK (public.has_staff_role(ARRAY['ops', 'owner']));

CREATE POLICY newsletter_staff_read ON public.newsletter_subscribers FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));

CREATE POLICY audit_logs_staff_read ON public.audit_logs FOR SELECT
  TO authenticated USING (public.has_staff_role(ARRAY['ops', 'owner']));

-- Safe public views (hide cost_price_paise, admin_notes, razorpay_signature, draft items)
CREATE OR REPLACE VIEW public.v_public_categories AS
  SELECT id, slug, name, description, sort_order, hero_image_path
  FROM public.categories
  WHERE is_active = true;

CREATE OR REPLACE VIEW public.v_public_products AS
  SELECT
    p.id,
    p.category_id,
    c.slug AS category_slug,
    p.slug,
    p.name,
    p.short_description,
    p.description,
    p.finish_family,
    p.gst_rate_bps,
    p.lead_time_days,
    p.is_surface_only_liquid,
    p.focal_x,
    p.focal_y,
    p.sort_order
  FROM public.products p
  JOIN public.categories c ON c.id = p.category_id
  WHERE p.status = 'published' AND c.is_active = true;

CREATE OR REPLACE VIEW public.v_public_variants AS
  SELECT
    v.id,
    v.product_id,
    v.sku,
    v.title,
    v.shade_code,
    v.swatch_hex,
    v.volume_label,
    v.pack_count,
    v.shipping_weight_grams,
    v.price_paise,
    v.compare_at_paise,
    v.sort_order,
    GREATEST(0, COALESCE(i.quantity_on_hand, 0) - COALESCE(i.quantity_reserved, 0)) AS available_qty
  FROM public.product_variants v
  JOIN public.products p ON p.id = v.product_id
  LEFT JOIN public.inventory_items i ON i.variant_id = v.id
  WHERE v.is_active = true AND p.status = 'published';

CREATE OR REPLACE VIEW public.v_public_product_images AS
  SELECT
    img.id,
    img.product_id,
    img.variant_id,
    img.storage_path,
    img.alt_text,
    img.width,
    img.height,
    img.sort_order,
    img.is_primary
  FROM public.product_images img
  JOIN public.products p ON p.id = img.product_id
  WHERE p.status = 'published';

CREATE OR REPLACE VIEW public.v_public_home_blocks AS
  SELECT id, slot_key, heading, subcopy, cta_label, cta_href, image_path, focal_x, focal_y, meta_json, sort_order
  FROM public.home_blocks
  WHERE is_published = true;

CREATE OR REPLACE VIEW public.v_public_store_settings AS
  SELECT key, value_json
  FROM public.store_settings
  WHERE is_public = true;

GRANT SELECT ON
  public.v_public_categories,
  public.v_public_products,
  public.v_public_variants,
  public.v_public_product_images,
  public.v_public_home_blocks,
  public.v_public_store_settings
TO anon, authenticated;
