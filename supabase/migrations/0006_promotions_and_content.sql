-- 0006_promotions_and_content.sql
-- Coupons, redemptions (written strictly inside create_order_atomic), store settings & home blocks.

CREATE TABLE public.coupons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL,
  description text,
  discount_type text NOT NULL CHECK (discount_type IN ('percentage', 'fixed_paise')),
  discount_value bigint NOT NULL CHECK (discount_value > 0),
  max_discount_paise bigint CHECK (max_discount_paise IS NULL OR max_discount_paise >= 0),
  min_order_paise bigint NOT NULL DEFAULT 0 CHECK (min_order_paise >= 0),
  usage_limit integer CHECK (usage_limit IS NULL OR usage_limit > 0),
  used_count integer NOT NULL DEFAULT 0 CHECK (used_count >= 0),
  per_customer_limit integer NOT NULL DEFAULT 1 CHECK (per_customer_limit > 0),
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT coupons_pct_max_100 CHECK (discount_type <> 'percentage' OR discount_value <= 100),
  CONSTRAINT coupons_used_lte_limit CHECK (usage_limit IS NULL OR used_count <= usage_limit)
);

CREATE UNIQUE INDEX idx_coupons_code_lower ON public.coupons (LOWER(code));
CREATE TRIGGER trg_coupons_updated_at
  BEFORE UPDATE ON public.coupons
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.coupon_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  coupon_id uuid NOT NULL REFERENCES public.coupons (id) ON DELETE RESTRICT,
  order_id uuid NOT NULL REFERENCES public.orders (id) ON DELETE RESTRICT,
  customer_email text NOT NULL,
  discount_paise bigint NOT NULL CHECK (discount_paise >= 0),
  status text NOT NULL DEFAULT 'applied' CHECK (status IN ('applied', 'released')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT coupon_redemptions_unique_order UNIQUE (coupon_id, order_id)
);

CREATE INDEX idx_coupon_redemptions_email ON public.coupon_redemptions (coupon_id, LOWER(customer_email))
  WHERE status = 'applied';
CREATE TRIGGER trg_coupon_redemptions_updated_at
  BEFORE UPDATE ON public.coupon_redemptions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.store_settings (
  key text PRIMARY KEY,
  value_json jsonb NOT NULL,
  is_public boolean NOT NULL DEFAULT false,
  updated_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_store_settings_updated_at
  BEFORE UPDATE ON public.store_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.home_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_key text NOT NULL UNIQUE,
  heading text NOT NULL,
  subcopy text,
  cta_label text,
  cta_href text,
  image_path text,
  focal_x numeric(4, 3) NOT NULL DEFAULT 0.500 CHECK (focal_x >= 0 AND focal_x <= 1),
  focal_y numeric(4, 3) NOT NULL DEFAULT 0.500 CHECK (focal_y >= 0 AND focal_y <= 1),
  meta_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_home_blocks_updated_at
  BEFORE UPDATE ON public.home_blocks
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
