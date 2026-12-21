-- 0005_payments_and_fulfilment.sql
-- Payment transactions, refunds, GST credit notes, shipments, and webhook event deduplication.

CREATE TABLE public.payment_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE RESTRICT,
  provider text NOT NULL DEFAULT 'razorpay' CHECK (provider IN ('razorpay', 'cod')),
  provider_order_id text UNIQUE,
  provider_payment_id text UNIQUE,
  -- Never expose signatures in public views or client responses.
  razorpay_signature text,
  amount_paise bigint NOT NULL CHECK (amount_paise >= 0),
  currency text NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  status text NOT NULL CHECK (status IN ('created', 'authorized', 'captured', 'failed', 'refunded')),
  method text,
  raw_meta jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_payment_tx_order_id ON public.payment_transactions (order_id);
CREATE TRIGGER trg_payment_tx_updated_at
  BEFORE UPDATE ON public.payment_transactions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.refunds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE RESTRICT,
  payment_transaction_id uuid REFERENCES public.payment_transactions (id) ON DELETE RESTRICT,
  provider_refund_id text UNIQUE,
  amount_paise bigint NOT NULL CHECK (amount_paise >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processed', 'failed')),
  reason text NOT NULL,
  actor_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_refunds_order_id ON public.refunds (order_id);
CREATE TRIGGER trg_refunds_updated_at
  BEFORE UPDATE ON public.refunds
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.credit_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  credit_note_number text NOT NULL UNIQUE,
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE RESTRICT,
  reason text NOT NULL CHECK (reason IN ('return', 'rto', 'cancellation', 'adjustment')),
  taxable_paise bigint NOT NULL CHECK (taxable_paise >= 0),
  tax_paise bigint NOT NULL CHECK (tax_paise >= 0),
  total_paise bigint NOT NULL CHECK (total_paise >= 0),
  issued_at timestamptz NOT NULL DEFAULT now(),
  actor_id uuid
);

CREATE INDEX idx_credit_notes_order_id ON public.credit_notes (order_id);
CREATE TRIGGER trg_credit_notes_immutable
  BEFORE UPDATE OR DELETE ON public.credit_notes
  FOR EACH ROW EXECUTE FUNCTION public.prevent_mutation();

CREATE TABLE public.shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE RESTRICT,
  courier_name text,
  awb_number text,
  tracking_url text,
  shiprocket_order_id text,
  is_surface_only boolean NOT NULL DEFAULT true,
  weight_grams integer CHECK (weight_grams IS NULL OR weight_grams > 0),
  status text NOT NULL DEFAULT 'label_created' CHECK (
    status IN ('label_created', 'in_transit', 'delivered', 'rto_initiated', 'rto_delivered')
  ),
  shipped_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_shipments_order_id ON public.shipments (order_id);
CREATE INDEX idx_shipments_awb ON public.shipments (awb_number) WHERE awb_number IS NOT NULL;
CREATE TRIGGER trg_shipments_updated_at
  BEFORE UPDATE ON public.shipments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.webhook_events (
  event_id text PRIMARY KEY,
  provider text NOT NULL DEFAULT 'razorpay',
  event_type text NOT NULL,
  order_id uuid REFERENCES public.orders (id) ON DELETE SET NULL,
  payload_hash text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_webhook_events_order ON public.webhook_events (order_id) WHERE order_id IS NOT NULL;
