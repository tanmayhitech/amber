/**
 * Locked Gatimaan Industries storefront showcase metadata matching
 * gatimaan-flagship-navy-copper.html / gatimaan-full-v3.jpg.
 *
 * All preview photography is served as optimized WebP from `/preview/*`
 * (total ~0.6 MB, strictly inside public/ < 1 MB budget) until live
 * Supabase Storage `catalog-media` URLs are attached.
 */

export interface HeroShadeSwatch {
  readonly id: 'gold' | 'rose' | 'copper' | 'black';
  readonly label: string;
  readonly phrase: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly dotGradient: string;
}

export interface FinishFamilyCard {
  readonly slug: string;
  readonly title: string;
  readonly shadeSummary: string;
  readonly startingPricePaise: number;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface FlagshipProductCard {
  readonly id: string;
  readonly variantId: string;
  readonly category: 'pvd' | 'metallic' | 'combo' | 'clear' | 'glossic';
  readonly badge: string;
  readonly sku: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly useLine: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly defaultSizeLabel: string;
  readonly packNote: string;
  readonly sizes: readonly {
    readonly label: string;
    readonly pricePaise: number;
    readonly note: string;
  }[];
  readonly singleLine?: string;
}

export const HERO_SWATCHES: readonly HeroShadeSwatch[] = [
  {
    id: 'gold',
    label: 'Sunlight Gold',
    phrase: 'Into Mirror Gold',
    imageSrc: '/preview/hero-gold.webp',
    imageAlt: 'Bare brushed stainless steel staircase transitioning into mirror PVD sunlight gold',
    dotGradient: 'linear-gradient(135deg,#EED06B 0%,#B4841A 75%,#7B590E 100%)',
  },
  {
    id: 'rose',
    label: 'Rose Gold',
    phrase: 'Into Rose Gold',
    imageSrc: '/preview/hero-rose.webp',
    imageAlt: 'Bare brushed stainless steel staircase transitioning into mirror PVD rose gold',
    dotGradient: 'linear-gradient(135deg,#E8B2A9 0%,#A65E57 75%,#743D38 100%)',
  },
  {
    id: 'copper',
    label: 'PVD Copper',
    phrase: 'Into Mirror Copper',
    imageSrc: '/preview/hero-copper.webp',
    imageAlt: 'Bare brushed stainless steel staircase transitioning into mirror PVD copper',
    dotGradient: 'linear-gradient(135deg,#DA8D5C 0%,#90431B 75%,#5E290D 100%)',
  },
  {
    id: 'black',
    label: 'Matte Black',
    phrase: 'Into Matte Black',
    imageSrc: '/preview/hero-black.webp',
    imageAlt: 'Bare brushed stainless steel staircase transitioning into matte black PVD',
    dotGradient: 'linear-gradient(135deg,#595D66 0%,#22252B 75%,#0D0E11 100%)',
  },
] as const;

export const FINISH_FAMILY_CARDS: readonly FinishFamilyCard[] = [
  {
    slug: 'pvd-glossy',
    title: 'PVD Glossy',
    shadeSummary: '25 Mirror Shades',
    startingPricePaise: 174900,
    imageSrc: '/preview/poster-glossy-v2.webp',
    imageAlt: 'Mirror-gloss 24K gold pull handle mounted on dark fluted metal panel',
  },
  {
    slug: 'pvd-matte',
    title: 'PVD Matte',
    shadeSummary: '25 Satin Shades',
    startingPricePaise: 174900,
    imageSrc: '/preview/poster-matte-v2.webp',
    imageAlt: 'Satin matte PVD rose-gold curved lever handle on fluted wall',
  },
  {
    slug: 'metallic-twin',
    title: 'Metallic Twin',
    shadeSummary: '3 Metallic Shades',
    startingPricePaise: 239900,
    imageSrc: '/preview/poster-metallic.webp',
    imageAlt: 'Brushed metallic champagne gold, silver, and rose gold sample bars on dark slate',
  },
  {
    slug: 'antique-finishes',
    title: 'Antique Finishes',
    shadeSummary: '10 Aged Shades',
    startingPricePaise: 379900,
    imageSrc: '/preview/poster-antique.webp',
    imageAlt: 'Brushed and aged antique bronze cabinet hardware on dark basalt slate',
  },
] as const;

export const COMPANION_CATEGORIES = [
  { slug: 'clear-coat-and-kits', title: 'Clear Coat & Kits', startingPricePaise: 149900 },
  { slug: 'glossic-care', title: 'Glossic™ Surface Care', startingPricePaise: 49900 },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Direct factory pricing',
    body: 'No distributor markup. Consistent batch shades from 500 ml twin packs to 5 Ltr bulk drums.',
  },
  {
    title: 'Spray on installed steel',
    body: 'Coat SS 202, 304, and 316 railings right on site with no dismantling or vacuum chamber wait.',
  },
  {
    title: 'GST billing on every order',
    body: 'HSN-coded tax invoices ready for contractors, hotels, and interior studios across India.',
  },
  {
    title: 'Direct phone and WhatsApp support',
    body: 'Speak straight with the plant team for shade selection, Clear Lock pairing, and prep advice.',
  },
] as const;

export const PRODUCT_FILTER_TABS = [
  { key: 'all', label: 'All Bestsellers (16)' },
  { key: 'pvd', label: 'PVD Finishes (7)' },
  { key: 'metallic', label: 'Metallic Twin Packs (4)' },
  { key: 'combo', label: 'Combo Kits (2)' },
  { key: 'clear', label: 'Clear Lock (1)' },
  { key: 'glossic', label: 'Glossic Care (2)' },
] as const;

export const FLAGSHIP_PRODUCTS: readonly FlagshipProductCard[] = [
  {
    id: 'gi02',
    variantId: 'gi02-500ml',
    category: 'pvd',
    badge: 'Pack of 2',
    sku: 'GI02',
    categoryLabel: 'Steel Coat · Mirror PVD',
    title: 'PVD Rose Gold Spray',
    useLine: 'For: SS Railings, Lift Jambs & Profiles',
    imageSrc: '/preview/prod-rose-gold.webp',
    imageAlt: 'Steel Coat PVD Rose Gold twin pack bottles',
    defaultSizeLabel: '500 ml',
    packNote: '500 ml (2 pcs) · GST incl.',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · GST incl.' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi01',
    variantId: 'gi01-1ltr',
    category: 'pvd',
    badge: 'Pack of 2',
    sku: 'GI01',
    categoryLabel: 'Steel Coat · Mirror PVD',
    title: 'PVD Sunlight Gold Spray',
    useLine: 'For: Balustrades, Showrooms & Gates',
    imageSrc: '/preview/prod-sunlight-gold.webp',
    imageAlt: 'Steel Coat PVD Sunlight Gold twin pack bottles',
    defaultSizeLabel: '1 Ltr',
    packNote: '1 Ltr (2 pcs) · Popular Size',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · Popular Size' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi16',
    variantId: 'gi16-500ml',
    category: 'pvd',
    badge: 'Pack of 2',
    sku: 'GI16',
    categoryLabel: 'Steel Coat · Satin Matte',
    title: 'SS PVD Matte Gold',
    useLine: 'For: Brushed Door Frames & Partition Grids',
    imageSrc: '/preview/prod-matte-gold.webp',
    imageAlt: 'Steel Coat SS PVD Matte Gold twin pack bottles',
    defaultSizeLabel: '500 ml',
    packNote: '500 ml (2 pcs) · GST incl.',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · GST incl.' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi10',
    variantId: 'gi10-1ltr',
    category: 'metallic',
    badge: 'Pack of 2',
    sku: 'GI10',
    categoryLabel: 'Steel Coat · Metallic Twin',
    title: 'Metallic Rose Gold System',
    useLine: 'For: Metal, Wood & Accent Furniture',
    imageSrc: '/preview/prod-metallic-twin.webp',
    imageAlt: 'Metallic Rose Gold twin system bottles',
    defaultSizeLabel: '1 Ltr',
    packNote: 'Twin Base + Clear System',
    singleLine: '1 Ltr Twin Pack · 2 Bottles Included',
    sizes: [{ label: '1 Ltr', pricePaise: 239900, note: 'Twin Base + Clear System' }],
  },
  {
    id: 'gi11',
    variantId: 'gi11-500ml',
    category: 'clear',
    badge: 'Pack of 2',
    sku: 'GI11 / GI05',
    categoryLabel: 'Clear Lock · Topcoat Shield',
    title: 'Anti-Scratch Clear Coat',
    useLine: 'For: Sealing PVD Gold & Bare Metal Gloss',
    imageSrc: '/preview/prod-clear-coat.webp',
    imageAlt: 'Steel Coat Clear Protective Spray twin pack',
    defaultSizeLabel: '500 ml',
    packNote: '500 ml (2 pcs) · GST incl.',
    sizes: [
      { label: '500 ml', pricePaise: 149900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 239900, note: '1 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'pc02',
    variantId: 'pc02-500ml',
    category: 'glossic',
    badge: 'Single Bottle',
    sku: 'PC-02',
    categoryLabel: 'Glossic™ · Surface Care',
    title: 'Multi-Surface Polish',
    useLine: 'For: Stainless Steel, Wood, Chrome & Laminate',
    imageSrc: '/preview/prod-glossic.webp',
    imageAlt: 'Glossic multi-surface polishing compound bottle',
    defaultSizeLabel: '500 ml',
    packNote: 'Retail Single Bottle · GST incl.',
    singleLine: '500 ml Care Bottle · Clean & Shine',
    sizes: [{ label: '500 ml', pricePaise: 65000, note: 'Retail Single Bottle · GST incl.' }],
  },
] as const;

export const APPLICATION_STEPS = [
  {
    num: 'STEP 01',
    title: 'Clean & Prep Surface',
    body: 'Wipe grease, dust, and polishing residue completely off stainless steel, aluminum, or brass profiles before coating.',
  },
  {
    num: 'STEP 02',
    title: 'Apply Steel Coat PVD',
    body: 'Spray smooth overlapping passes of Mirror Gloss or Satin Matte PVD. Bonds touch-dry in 15 minutes with zero dismantling.',
  },
  {
    num: 'STEP 03',
    title: 'Seal With Clear Lock',
    body: 'Finish high-touch handles and railings with Anti-Scratch Clear Spray (GI11 / GI05) for lasting corrosion protection.',
  },
] as const;

export const BULK_SHADES = [
  'PVD Rose Gold (GI02)',
  'PVD Sunlight Gold (GI01)',
  'PVD Copper (GI04)',
  'SS Matte Black (GI17)',
] as const;

export const BULK_VOLUMES = [
  {
    label: '5 Ltr Commercial (2 pcs/pack)',
    value: '5 Ltr',
    pricePaise: 1199900,
    weightNote: '2 Cans / Pack · 5.1 kg Ship Weight',
  },
  {
    label: '1 Ltr Project Pack (2 pcs/pack)',
    value: '1 Ltr',
    pricePaise: 289900,
    weightNote: '2 Bottles / Pack · 1.1 kg Ship Weight',
  },
  {
    label: '500 ml Trial Pack (2 pcs/pack)',
    value: '500 ml',
    pricePaise: 174900,
    weightNote: '2 Bottles / Pack · 0.6 kg Ship Weight',
  },
] as const;
