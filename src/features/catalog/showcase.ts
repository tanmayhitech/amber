/**
 * Locked Gatimaan Industries storefront showcase metadata matching
 * gatimaan-flagship-navy-copper.html / gatimaan-full-v3.jpg.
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
  readonly category: 'pvd' | 'metallic' | 'clear' | 'glossic';
  readonly collectionSlugs: readonly string[];
  readonly badge: string;
  readonly sku: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly useLine: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly defaultSizeLabel: string;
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
    imageSrc: '/preview/hero-v2-gold.webp',
    imageAlt:
      'Bare brushed stainless steel staircase handrail sweeping seamlessly into mirror 24K gold',
    dotGradient: 'linear-gradient(135deg,#EED06B 0%,#B4841A 75%,#7B590E 100%)',
  },
  {
    id: 'rose',
    label: 'Rose Gold',
    phrase: 'Into Rose Gold',
    imageSrc: '/preview/hero-v2-rose.webp',
    imageAlt:
      'Bare brushed stainless steel staircase handrail sweeping seamlessly into mirror PVD rose gold',
    dotGradient: 'linear-gradient(135deg,#E8B2A9 0%,#A65E57 75%,#743D38 100%)',
  },
  {
    id: 'copper',
    label: 'PVD Copper',
    phrase: 'Into Mirror Copper',
    imageSrc: '/preview/hero-v2-copper.webp',
    imageAlt:
      'Bare brushed stainless steel staircase handrail sweeping seamlessly into mirror PVD copper',
    dotGradient: 'linear-gradient(135deg,#DA8D5C 0%,#90431B 75%,#5E290D 100%)',
  },
  {
    id: 'black',
    label: 'Matte Black',
    phrase: 'Into Matte Black',
    imageSrc: '/preview/hero-v2-black.webp',
    imageAlt:
      'Bare brushed stainless steel staircase handrail sweeping seamlessly into satin matte black PVD',
    dotGradient: 'linear-gradient(135deg,#595D66 0%,#22252B 75%,#0D0E11 100%)',
  },
] as const;

export const FINISH_FAMILY_CARDS: readonly FinishFamilyCard[] = [
  {
    slug: 'pvd-glossy',
    title: 'PVD Glossy',
    shadeSummary: '25 Mirror Shades',
    startingPricePaise: 174900,
    imageSrc: '/preview/poster-glossy-v3.webp',
    imageAlt: 'Mirror-gloss 24K gold lever handle mounted on dark fluted bronze metal panel',
  },
  {
    slug: 'pvd-matte',
    title: 'PVD Matte',
    shadeSummary: '25 Satin Shades',
    startingPricePaise: 174900,
    imageSrc: '/preview/poster-matte-hq.webp',
    imageAlt: 'Satin matte PVD rose-gold curved lever handle on fluted wall',
  },
  {
    slug: 'metallic-twin',
    title: 'Metallic Twin',
    shadeSummary: '3 Metallic Shades',
    startingPricePaise: 239900,
    imageSrc: '/preview/poster-metallic-hq.webp',
    imageAlt: 'Brushed metallic champagne gold, silver, and rose gold sample bars on dark slate',
  },
  {
    slug: 'antique-finishes',
    title: 'Antique Finishes',
    shadeSummary: '10 Aged Shades',
    startingPricePaise: 379900,
    imageSrc: '/preview/poster-antique-hq.webp',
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

export const FLAGSHIP_PRODUCTS: readonly FlagshipProductCard[] = [
  {
    id: 'gi02',
    category: 'pvd',
    collectionSlugs: ['all', 'pvd-glossy'],
    badge: 'Pack of 2',
    sku: 'GI02',
    categoryLabel: 'Steel Coat · Mirror PVD',
    title: 'PVD Rose Gold Spray',
    useLine: 'For: SS Railings, Lift Jambs & Profiles',
    imageSrc: '/preview/prod-rose-gold-hq.webp',
    imageAlt: 'Steel Coat PVD Rose Gold twin pack bottles',
    defaultSizeLabel: '500 ml',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · GST incl.' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi01',
    category: 'pvd',
    collectionSlugs: ['all', 'pvd-glossy'],
    badge: 'Pack of 2',
    sku: 'GI01',
    categoryLabel: 'Steel Coat · Mirror PVD',
    title: 'PVD Sunlight Gold Spray',
    useLine: 'For: Balustrades, Showrooms & Gates',
    imageSrc: '/preview/prod-sunlight-gold-hq.webp',
    imageAlt: 'Steel Coat PVD Sunlight Gold twin pack bottles',
    defaultSizeLabel: '1 Ltr',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · Popular Size' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi16',
    category: 'pvd',
    collectionSlugs: ['all', 'pvd-matte'],
    badge: 'Pack of 2',
    sku: 'GI16',
    categoryLabel: 'Steel Coat · Satin Matte',
    title: 'SS PVD Matte Gold',
    useLine: 'For: Brushed Door Frames & Partition Grids',
    imageSrc: '/preview/prod-matte-gold-hq.webp',
    imageAlt: 'Steel Coat SS PVD Matte Gold twin pack bottles',
    defaultSizeLabel: '500 ml',
    sizes: [
      { label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · GST incl.' },
      { label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'gi10',
    category: 'metallic',
    collectionSlugs: ['all', 'metallic-twin'],
    badge: 'Pack of 2',
    sku: 'GI10',
    categoryLabel: 'Steel Coat · Metallic Twin',
    title: 'Metallic Rose Gold System',
    useLine: 'For: Metal, Wood & Accent Furniture',
    imageSrc: '/preview/prod-metallic-twin-hq.webp',
    imageAlt: 'Metallic Rose Gold twin system bottles',
    defaultSizeLabel: '1 Ltr',
    singleLine: '1 Ltr Twin Pack · 2 Bottles Included',
    sizes: [{ label: '1 Ltr', pricePaise: 239900, note: 'Twin Base + Clear System' }],
  },
  {
    id: 'gi11',
    category: 'clear',
    collectionSlugs: ['all', 'clear-coat-and-kits'],
    badge: 'Pack of 2',
    sku: 'GI11 / GI05',
    categoryLabel: 'Clear Lock · Topcoat Shield',
    title: 'Anti-Scratch Clear Coat',
    useLine: 'For: Sealing PVD Gold & Bare Metal Gloss',
    imageSrc: '/preview/prod-clear-coat-hq.webp',
    imageAlt: 'Steel Coat Clear Protective Spray twin pack',
    defaultSizeLabel: '500 ml',
    sizes: [
      { label: '500 ml', pricePaise: 149900, note: '500 ml (2 pcs) · GST incl.' },
      { label: '1 Ltr', pricePaise: 239900, note: '1 Ltr (2 pcs) · GST incl.' },
    ],
  },
  {
    id: 'pc02',
    category: 'glossic',
    collectionSlugs: ['all', 'glossic-care'],
    badge: 'Single Bottle',
    sku: 'PC-02',
    categoryLabel: 'Glossic™ · Surface Care',
    title: 'Multi-Surface Polish',
    useLine: 'For: Stainless Steel, Wood, Chrome & Laminate',
    imageSrc: '/preview/prod-glossic-hq.webp',
    imageAlt: 'Glossic multi-surface polishing compound bottle',
    defaultSizeLabel: '500 ml',
    singleLine: '500 ml Care Bottle · Clean & Shine',
    sizes: [{ label: '500 ml', pricePaise: 65000, note: 'Retail Single Bottle · GST incl.' }],
  },
] as const;

export interface AntiqueShade {
  readonly code: string;
  readonly name: string;
  readonly summary: string;
  readonly highlightHex: string;
  readonly midHex: string;
  readonly shadowHex: string;
  readonly sampleFilter: string;
}

export interface AntiquePackOption {
  readonly id: '1ltr-kit' | '500ml' | '5ltr';
  readonly label: string;
  readonly pricePaise: number | null;
  readonly note: string;
}

export const ANTIQUE_SHADES: readonly AntiqueShade[] = [
  {
    code: 'A01',
    name: 'Antique Gold',
    summary: 'Warm brushed 24K antique gold coating for gates, lobbies, and steel railings.',
    highlightHex: '#F5DC86',
    midHex: '#BD8A2A',
    shadowHex: '#593B09',
    sampleFilter: 'saturate(1.14) brightness(1.03) contrast(1.02)',
  },
  {
    code: 'A02',
    name: 'Antique Bronze',
    summary: 'Rich burnished bronze tone crafted for door handles, lift jambs, and panels.',
    highlightHex: '#E5A672',
    midHex: '#9C5C34',
    shadowHex: '#47220D',
    sampleFilter: 'hue-rotate(-10deg) saturate(1.08) brightness(0.94) contrast(1.05)',
  },
  {
    code: 'A03',
    name: 'Antique Copper',
    summary: 'Aged architectural copper spray finish with warm satin metallic depth.',
    highlightHex: '#EE9966',
    midHex: '#B25225',
    shadowHex: '#541E08',
    sampleFilter: 'hue-rotate(-18deg) saturate(1.24) brightness(0.96) contrast(1.06)',
  },
  {
    code: 'A04',
    name: 'Antique Brass',
    summary: 'Muted champagne-olive brushed brass tailored for cabinetry and trim profiles.',
    highlightHex: '#E8DE92',
    midHex: '#AAA04A',
    shadowHex: '#4C461A',
    sampleFilter: 'hue-rotate(11deg) saturate(0.88) brightness(1.04) contrast(0.98)',
  },
  {
    code: 'A05',
    name: 'Antique Silver',
    summary: 'Cool brushed pewter silver finish for minimal doors, louvers, and SS rails.',
    highlightHex: '#F3F5F8',
    midHex: '#9CA2AA',
    shadowHex: '#454951',
    sampleFilter: 'grayscale(0.94) brightness(1.10) contrast(1.06)',
  },
  {
    code: 'A06',
    name: 'Antique Brown',
    summary: 'Deep espresso bronze spray finish built for exterior facades and balconies.',
    highlightHex: '#C28E70',
    midHex: '#704530',
    shadowHex: '#2E190F',
    sampleFilter: 'hue-rotate(-14deg) saturate(0.76) brightness(0.78) contrast(1.10)',
  },
  {
    code: 'A07',
    name: 'Dark Antique',
    summary: 'Smoky oiled charcoal-bronze coating for clean monochrome hardware.',
    highlightHex: '#B3A79D',
    midHex: '#5F554D',
    shadowHex: '#221D1A',
    sampleFilter: 'grayscale(0.76) brightness(0.76) contrast(1.14)',
  },
  {
    code: 'A08',
    name: 'Vintage Brass',
    summary: 'Honeyed heritage brass finish suited to villa gates and carved grilles.',
    highlightHex: '#F0CC70',
    midHex: '#AE852A',
    shadowHex: '#523B09',
    sampleFilter: 'hue-rotate(3deg) saturate(1.18) brightness(0.99) contrast(1.04)',
  },
  {
    code: 'A09',
    name: 'Rustic Bronze',
    summary: 'Weathered amber bronze coating for heritage doors and architectural columns.',
    highlightHex: '#D1975C',
    midHex: '#885425',
    shadowHex: '#3B2009',
    sampleFilter: 'hue-rotate(-11deg) saturate(0.96) brightness(0.86) contrast(1.08)',
  },
  {
    code: 'A10',
    name: 'Old Brass',
    summary: 'Classic aged olive-brass patina formulated for European hardware and fittings.',
    highlightHex: '#C4BB73',
    midHex: '#7C753A',
    shadowHex: '#363315',
    sampleFilter: 'hue-rotate(19deg) saturate(0.74) brightness(0.91) contrast(1.05)',
  },
] as const;

export const ANTIQUE_PACK_OPTIONS: readonly AntiquePackOption[] = [
  {
    id: '1ltr-kit',
    label: '1 Ltr Kit',
    pricePaise: 379900,
    note: 'Factory-direct kit · GST incl.',
  },
  {
    id: '500ml',
    label: '500 ml',
    pricePaise: null,
    note: 'Trial pack · Trade desk rate',
  },
  {
    id: '5ltr',
    label: '5 Ltr',
    pricePaise: null,
    note: 'Commercial batch · B2B rate',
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

export function makeCartVariantId(productId: string, sizeLabel: string): string {
  return `${productId}-${sizeLabel.toLowerCase().replace(/\s+/g, '')}`;
}

export function makeAntiqueCartVariantId(
  shadeCode: string,
  packId: AntiquePackOption['id'],
): string {
  return `antique-${shadeCode.toLowerCase()}-${packId}`;
}

export function resolveCartLineDisplay(variantId: string) {
  for (const product of FLAGSHIP_PRODUCTS) {
    for (const sz of product.sizes) {
      if (makeCartVariantId(product.id, sz.label) === variantId) {
        return {
          title: product.title,
          sku: product.sku,
          sizeLabel: sz.label,
          pricePaise: sz.pricePaise,
          note: sz.note,
          imageSrc: product.imageSrc,
        };
      }
    }
  }

  for (const shade of ANTIQUE_SHADES) {
    for (const pack of ANTIQUE_PACK_OPTIONS) {
      if (pack.pricePaise !== null && makeAntiqueCartVariantId(shade.code, pack.id) === variantId) {
        return {
          title: `Steel Coat ${shade.name}`,
          sku: `${shade.code} · Antique`,
          sizeLabel: pack.label,
          pricePaise: pack.pricePaise,
          note: pack.note,
          imageSrc: '/preview/poster-antique-hq.webp',
        };
      }
    }
  }

  return null;
}
