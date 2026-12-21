import 'server-only';
import type {
  PublicCategoryRow,
  PublicProductImageRow,
  PublicProductRow,
  PublicVariantRow,
} from '@/lib/db/database.types';
import { createSupabaseServerClient } from '@/lib/db/server';

export interface CatalogProductView {
  readonly product: PublicProductRow;
  readonly variants: readonly PublicVariantRow[];
  readonly primaryImage: PublicProductImageRow | null;
}

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env['NEXT_PUBLIC_SUPABASE_URL'] && process.env['NEXT_PUBLIC_SUPABASE_ANON_KEY'],
  );
}

/**
 * Fetches published categories strictly from safe public view `v_public_categories`.
 * Returns empty array cleanly when env is not yet attached (never fakes DB writes).
 */
export async function fetchPublicCategories(): Promise<readonly PublicCategoryRow[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('v_public_categories')
    .select('id, slug, name, description, sort_order, hero_image_path')
    .order('sort_order', { ascending: true })
    .limit(50);
  if (error || !data) return [];
  return data as PublicCategoryRow[];
}

export async function fetchPublicProductsByCategory(
  categorySlug: string | null,
  limit = 24,
  offset = 0,
): Promise<readonly CatalogProductView[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createSupabaseServerClient();

  let prodQuery = supabase
    .from('v_public_products')
    .select(
      'id, category_id, category_slug, slug, name, short_description, description, finish_family, gst_rate_bps, lead_time_days, is_surface_only_liquid, focal_x, focal_y, sort_order',
    )
    .order('sort_order', { ascending: true })
    .range(offset, offset + limit - 1);

  if (categorySlug && categorySlug !== 'all') {
    prodQuery = prodQuery.eq('category_slug', categorySlug);
  }

  const { data: products, error } = await prodQuery;
  if (error || !products || products.length === 0) return [];

  const productIds = (products as PublicProductRow[]).map((p) => p.id);
  const [variantsRes, imagesRes] = await Promise.all([
    supabase
      .from('v_public_variants')
      .select(
        'id, product_id, sku, title, shade_code, swatch_hex, volume_label, pack_count, shipping_weight_grams, price_paise, compare_at_paise, sort_order, available_qty',
      )
      .in('product_id', productIds)
      .order('sort_order', { ascending: true }),
    supabase
      .from('v_public_product_images')
      .select(
        'id, product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary',
      )
      .in('product_id', productIds)
      .order('sort_order', { ascending: true }),
  ]);

  const variants = (variantsRes.data ?? []) as PublicVariantRow[];
  const images = (imagesRes.data ?? []) as PublicProductImageRow[];

  return (products as PublicProductRow[]).map((product) => ({
    product,
    variants: variants.filter((v) => v.product_id === product.id),
    primaryImage:
      images.find((i) => i.product_id === product.id && i.is_primary) ??
      images.find((i) => i.product_id === product.id) ??
      null,
  }));
}

export async function fetchPublicProductBySlug(slug: string): Promise<{
  readonly product: PublicProductRow;
  readonly variants: readonly PublicVariantRow[];
  readonly images: readonly PublicProductImageRow[];
} | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  const { data: product, error } = await supabase
    .from('v_public_products')
    .select(
      'id, category_id, category_slug, slug, name, short_description, description, finish_family, gst_rate_bps, lead_time_days, is_surface_only_liquid, focal_x, focal_y, sort_order',
    )
    .eq('slug', slug)
    .maybeSingle();

  if (error || !product) return null;
  const typedProduct = product as PublicProductRow;

  const [variantsRes, imagesRes] = await Promise.all([
    supabase
      .from('v_public_variants')
      .select(
        'id, product_id, sku, title, shade_code, swatch_hex, volume_label, pack_count, shipping_weight_grams, price_paise, compare_at_paise, sort_order, available_qty',
      )
      .eq('product_id', typedProduct.id)
      .order('sort_order', { ascending: true }),
    supabase
      .from('v_public_product_images')
      .select(
        'id, product_id, variant_id, storage_path, alt_text, width, height, sort_order, is_primary',
      )
      .eq('product_id', typedProduct.id)
      .order('sort_order', { ascending: true }),
  ]);

  return {
    product: typedProduct,
    variants: (variantsRes.data ?? []) as PublicVariantRow[],
    images: (imagesRes.data ?? []) as PublicProductImageRow[],
  };
}
