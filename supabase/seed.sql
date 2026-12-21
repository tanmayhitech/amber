-- Dev-only idempotent seed data (DO NOTHING on conflict; NEVER run in production).
-- HSN codes intentionally stay NULL until client confirms official GST filing codes.

INSERT INTO public.categories (slug, name, description, sort_order, is_active) VALUES
  ('pvd-glossy', 'PVD Glossy', 'High-mirror architectural PVD coating finishes for SS 202, 304 & 316.', 1, true),
  ('pvd-matte', 'PVD Matte', 'Low-glare satin matte architectural finishes engineered for interiors & handrails.', 2, true),
  ('metallic-twin', 'Metallic Twin Packs', 'Gold, Silver & Rose Gold 1 Ltr twin-pack metallic coating systems.', 3, true),
  ('antique-finishes', 'Antique Finishes', 'Brushed and aged architectural antique tones (A01–A10 series).', 4, true),
  ('clear-coat-and-kits', 'Clear Coat & Kits', 'Clear Lock anti-scratch topcoats and complete application kits.', 5, true),
  ('glossic-care', 'Glossic™ Surface Care', 'Retail polish and maintenance care for coated and raw steel surfaces.', 6, true)
ON CONFLICT DO NOTHING;

INSERT INTO public.store_settings (key, value_json, is_public) VALUES
  ('announcement_bar', '{"text":"FACTORY-DIRECT FROM KANPUR · 48-HR DISPATCH · GST BILLING ON ALL ORDERS"}'::jsonb, true),
  ('fx_display_rates', '{"USD":0.012,"AED":0.044,"EUR":0.011,"GBP":0.0095}'::jsonb, true)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.home_blocks (slot_key, heading, subcopy, cta_label, cta_href, sort_order, is_published) VALUES
  ('hero', 'Ordinary Steel. PVD Gold. One Afternoon.', 'Apply directly on installed SS 202, 304 & 316 — no dismantling, no vacuum chambers.', 'Explore Finishes', '/collections/all', 1, true),
  ('why_choose', 'Why Fabricators & Architects Choose Gatimaan', 'Straight from the plant that formulates it — no middlemen, no chamber delays, no guesswork.', 'About Our Plant', '/about', 2, true)
ON CONFLICT (slot_key) DO NOTHING;

-- Sample representative dev products (explicitly NOT the reconciled final SKU sheet).
DO $$
DECLARE
  v_cat_glossy uuid;
  v_cat_matte uuid;
  v_cat_metallic uuid;
  v_cat_antique uuid;
  v_cat_clear uuid;
  v_cat_care uuid;
  v_prod_id uuid;
  v_var_id uuid;
BEGIN
  SELECT id INTO v_cat_glossy FROM public.categories WHERE slug = 'pvd-glossy';
  SELECT id INTO v_cat_matte FROM public.categories WHERE slug = 'pvd-matte';
  SELECT id INTO v_cat_metallic FROM public.categories WHERE slug = 'metallic-twin';
  SELECT id INTO v_cat_antique FROM public.categories WHERE slug = 'antique-finishes';
  SELECT id INTO v_cat_clear FROM public.categories WHERE slug = 'clear-coat-and-kits';
  SELECT id INTO v_cat_care FROM public.categories WHERE slug = 'glossic-care';

  -- PVD Glossy Sunlight Gold
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_glossy, 'steel-coat-sunlight-gold-glossy', 'Steel Coat Sunlight Gold (Glossy)', 'High-mirror architectural gold PVD coating for installed stainless steel.', 'PVD Glossy', 'published', NULL, 1800, 2, 1)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'GI01-500ML', '500 ml Twin Pack', 'GI01', '#C8A24A', '500 ml', 650, 174900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 25, 0);
  END IF;

  -- PVD Glossy Rose Gold
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_glossy, 'steel-coat-rose-gold-glossy', 'Steel Coat Rose Gold (Glossy)', 'Warm architectural rose gold mirror finish for lifts, railings & trims.', 'PVD Glossy', 'published', NULL, 1800, 2, 2)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'GI02-500ML', '500 ml Twin Pack', 'GI02', '#B97864', '500 ml', 650, 174900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 20, 0);
  END IF;

  -- PVD Matte Gold
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_matte, 'steel-coat-matte-gold', 'Steel Coat Matte Gold', 'Low-glare satin matte gold coating for modern architectural metalwork.', 'PVD Matte', 'published', NULL, 1800, 2, 3)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'GI16-500ML', '500 ml Twin Pack', 'GI16', '#B89652', '500 ml', 650, 174900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 18, 0);
  END IF;

  -- Metallic Twin Pack
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_metallic, 'steel-coat-metallic-twin', 'Steel Coat Metallic Twin Pack', 'Fine metallic flake finish system available in Gold, Silver & Rose Gold.', 'Metallic', 'published', NULL, 1800, 2, 4)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'GI10-1LTR', '1 Ltr Twin Pack', 'GI10', '#C5A888', '1 Ltr', 1200, 239900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 15, 0);
  END IF;

  -- Antique Finish
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_antique, 'steel-coat-antique-bronze', 'Steel Coat Antique Bronze Kit', 'Brushed aged bronze coating kit for architectural hardware & facades.', 'Antique', 'published', NULL, 1800, 5, 5)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'A01-KIT', 'Complete Kit', 'A01', '#7A5B36', '1 Ltr Kit', 1500, 379900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 10, 0);
  END IF;

  -- Clear Coat
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_clear, 'clear-lock-topcoat', 'Clear Lock Anti-Scratch Topcoat', 'Protective clear lock topcoat for high-touch handrails & door hardware.', 'Clear Coat', 'published', NULL, 1800, 2, 6)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'PC-02-1LTR', '1 Ltr Pack', 'PC-02', '#DDE3EA', '1 Ltr', 1100, 149900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 30, 0);
  END IF;

  -- Glossic Care
  v_prod_id := NULL;
  INSERT INTO public.products (category_id, slug, name, short_description, finish_family, status, hsn_code, gst_rate_bps, lead_time_days, sort_order)
  VALUES (v_cat_care, 'glossic-surface-polish', 'Glossic™ Stainless Steel Polish', 'Streak-free surface polish and cleaner for stainless steel & coated finishes.', 'Surface Care', 'published', NULL, 1800, 2, 7)
  ON CONFLICT DO NOTHING RETURNING id INTO v_prod_id;
  IF v_prod_id IS NOT NULL THEN
    INSERT INTO public.product_variants (product_id, sku, title, shade_code, swatch_hex, volume_label, shipping_weight_grams, price_paise, is_active, sort_order)
    VALUES (v_prod_id, 'GLOSSIC-250ML', '250 ml Spray', NULL, '#E6EAEE', '250 ml', 350, 49900, true, 1)
    RETURNING id INTO v_var_id;
    INSERT INTO public.inventory_items (variant_id, quantity_on_hand, quantity_reserved) VALUES (v_var_id, 40, 0);
  END IF;
END;
$$;
