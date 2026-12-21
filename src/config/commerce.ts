/**
 * SINGLE SOURCE OF TRUTH — Commerce, Currency, Shipping & Expiry Rules.
 *
 * ALL money values are integer PAISE (1 INR = 100 paise). Never use floats.
 * Items marked TODO_CONFIRM must be verified with the client before production launch.
 */

export interface WeightSlabPaise {
  readonly maxWeightGrams: number;
  readonly feePaise: number;
}

export const DISPLAY_CURRENCIES = ['INR', 'USD', 'AED', 'EUR', 'GBP'] as const;
export type DisplayCurrency = (typeof DISPLAY_CURRENCIES)[number];

export const COMMERCE_CONFIG = {
  /** Settlement & GST invoicing currency. */
  settlementCurrency: 'INR' as const,
  /** Optional storefront display-only currency switcher (checkout settles in INR). */
  displayCurrencies: DISPLAY_CURRENCIES,
  displayFxDisclaimer: 'Display prices are approximate. Checkout and GST invoices settle in INR.',

  /** Order quantity limits per line item. */
  minCartQty: 1,
  maxCartQty: 50,

  /** Unpaid pending order expiry window (released by Supabase pg_cron every 15 min). */
  orderExpiryMinutes: 20,

  /** Shipping rules — TODO_CONFIRM against actual courier contract for liquid coatings. */
  freeShippingThresholdPaise: null as number | null, // TODO_CONFIRM: e.g. 149900 (₹1,499) or null
  flatShippingFeePaise: null as number | null, // TODO_CONFIRM: fallback flat fee if not weight-slabbed
  /** Chemical coatings (500 ml – 5 Ltr) typically require surface-only shipping slabs. */
  weightSlabsPaise: [
    // TODO_CONFIRM actual Shiprocket / courier surface rates in paise:
    // { maxWeightGrams: 1000, feePaise: 9900 },
    // { maxWeightGrams: 2500, feePaise: 14900 },
    // { maxWeightGrams: 6000, feePaise: 24900 },
  ] as readonly WeightSlabPaise[],

  /** Payment modes — TODO_CONFIRM whether COD is enabled or prepaid-only. */
  codEnabled: false, // TODO_CONFIRM with client
  codFeePaise: 0, // TODO_CONFIRM if codEnabled = true

  /** Return/Replacement policy — client live site currently conflicts (3 vs 30 days). */
  replacementWindowDays: null as number | null, // TODO_CONFIRM single authoritative value

  /** Tax rates & HSN defaults live PER-PRODUCT in DB (products.hsn_code / products.gst_rate_bps). */
  gstInclusivePricing: true, // TODO_CONFIRM: ₹499–₹11,999 catalog prices include GST?
  indianGstStateCodeSeller: '09' as const, // Uttar Pradesh (matches BRAND_CONFIG.address.gstStateCode)
} as const;

export const CACHE_TAGS = {
  catalog: 'catalog',
  homeMedia: 'home-media',
  storeSettings: 'store-settings',
} as const;
