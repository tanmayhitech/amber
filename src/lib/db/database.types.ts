/**
 * Hand-maintained bootstrap stub matching supabase/migrations/0001..0009.
 * OVERWRITE this file with generated types as soon as local Supabase Docker runs:
 *   npm run db:types
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'rto'
  | 'returned'
  | 'cancelled'
  | 'expired'
  | 'refunded';

export type StaffRole = 'owner' | 'ops' | 'catalog';

export interface PublicCategoryRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  hero_image_path: string | null;
}

export interface PublicProductRow {
  id: string;
  category_id: string;
  category_slug: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  finish_family: string | null;
  gst_rate_bps: number;
  lead_time_days: number;
  is_surface_only_liquid: boolean;
  focal_x: number;
  focal_y: number;
  sort_order: number;
}

export interface PublicVariantRow {
  id: string;
  product_id: string;
  sku: string;
  title: string;
  shade_code: string | null;
  swatch_hex: string | null;
  volume_label: string | null;
  pack_count: number;
  shipping_weight_grams: number;
  price_paise: number;
  compare_at_paise: number | null;
  sort_order: number;
  available_qty: number;
}

export interface PublicProductImageRow {
  id: string;
  product_id: string;
  variant_id: string | null;
  storage_path: string;
  alt_text: string;
  width: number | null;
  height: number | null;
  sort_order: number;
  is_primary: boolean;
}

export interface PublicHomeBlockRow {
  id: string;
  slot_key: string;
  heading: string;
  subcopy: string | null;
  cta_label: string | null;
  cta_href: string | null;
  image_path: string | null;
  focal_x: number;
  focal_y: number;
  meta_json: Json;
  sort_order: number;
}

export interface PublicStoreSettingRow {
  key: string;
  value_json: Json;
}
