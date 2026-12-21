-- 0002_catalog.sql
-- Categories, products, variants (integer paise), and media metadata.

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  hero_image_path text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT categories_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

CREATE UNIQUE INDEX idx_categories_slug_lower ON public.categories (LOWER(slug));

CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories (id) ON DELETE RESTRICT,
  slug text NOT NULL,
  name text NOT NULL,
  short_description text,
  description text,
  finish_family text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  -- Leave NULL until client confirms official HSN code from GST filing.
  hsn_code text CHECK (hsn_code IS NULL OR hsn_code ~ '^[0-9]{4,8}$'),
  gst_rate_bps integer NOT NULL DEFAULT 1800 CHECK (gst_rate_bps >= 0 AND gst_rate_bps <= 2800),
  lead_time_days integer NOT NULL DEFAULT 2 CHECK (lead_time_days >= 0 AND lead_time_days <= 90),
  is_surface_only_liquid boolean NOT NULL DEFAULT true,
  focal_x numeric(4, 3) NOT NULL DEFAULT 0.500 CHECK (focal_x >= 0 AND focal_x <= 1),
  focal_y numeric(4, 3) NOT NULL DEFAULT 0.500 CHECK (focal_y >= 0 AND focal_y <= 1),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT products_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

CREATE UNIQUE INDEX idx_products_slug_lower ON public.products (LOWER(slug));
CREATE INDEX idx_products_status_category ON public.products (status, category_id, sort_order);

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products (id) ON DELETE RESTRICT,
  sku text NOT NULL,
  title text NOT NULL,
  shade_code text,
  swatch_hex text CHECK (swatch_hex IS NULL OR swatch_hex ~ '^#[0-9A-Fa-f]{6}$'),
  volume_label text,
  pack_count integer NOT NULL DEFAULT 1 CHECK (pack_count >= 1),
  shipping_weight_grams integer NOT NULL DEFAULT 500 CHECK (shipping_weight_grams > 0),
  price_paise bigint NOT NULL CHECK (price_paise >= 0),
  compare_at_paise bigint CHECK (compare_at_paise IS NULL OR compare_at_paise >= price_paise),
  -- Never exposed in public views!
  cost_price_paise bigint CHECK (cost_price_paise IS NULL OR cost_price_paise >= 0),
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_product_variants_sku_lower ON public.product_variants (LOWER(sku));
CREATE INDEX idx_product_variants_product_active ON public.product_variants (product_id, is_active, sort_order);

CREATE TRIGGER trg_product_variants_updated_at
  BEFORE UPDATE ON public.product_variants
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products (id) ON DELETE CASCADE,
  variant_id uuid REFERENCES public.product_variants (id) ON DELETE SET NULL,
  storage_path text NOT NULL,
  alt_text text NOT NULL,
  width integer CHECK (width IS NULL OR width > 0),
  height integer CHECK (height IS NULL OR height > 0),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_primary boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_product_images_product_sort ON public.product_images (product_id, sort_order);
CREATE INDEX idx_product_images_variant ON public.product_images (variant_id) WHERE variant_id IS NOT NULL;
