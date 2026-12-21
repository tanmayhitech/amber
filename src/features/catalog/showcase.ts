/**
 * Verified architectural finish metadata matching the locked Gatimaan Industries
 * storefront design (Prussian Navy & Copper, 4 finish families + 2 companion lines).
 * Dynamic live stock, images, and prices load from Supabase `v_public_*` views
 * whenever NEXT_PUBLIC_SUPABASE_URL is configured.
 */

export interface FinishFamilyCard {
  readonly slug: string;
  readonly title: string;
  readonly shadeSummary: string;
  readonly startingPricePaise: number;
  readonly gradientStyle: string;
  readonly swatchHex: string;
}

export interface HeroShadeSwatch {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly hex: string;
  readonly sheenGradient: string;
}

export const HERO_SWATCHES: readonly HeroShadeSwatch[] = [
  {
    id: 'gold',
    label: 'Sunlight Gold',
    code: 'GI01',
    hex: '#C8A24A',
    sheenGradient:
      'linear-gradient(125deg, #0b131b 0%, #162432 42%, #7d6232 68%, #d6b25e 82%, #8c6e35 100%)',
  },
  {
    id: 'rose',
    label: 'Rose Gold',
    code: 'GI02',
    hex: '#B97864',
    sheenGradient:
      'linear-gradient(125deg, #0d1218 0%, #241b1e 42%, #7d4e43 68%, #d49682 82%, #875548 100%)',
  },
  {
    id: 'copper',
    label: 'Burnished Copper',
    code: 'GI08',
    hex: '#B55127',
    sheenGradient:
      'linear-gradient(125deg, #0c1218 0%, #231915 42%, #7d381c 68%, #cf6d40 82%, #823c1f 100%)',
  },
  {
    id: 'black',
    label: 'Graphite Black',
    code: 'GI19',
    hex: '#2E343B',
    sheenGradient:
      'linear-gradient(125deg, #080b0f 0%, #161c24 44%, #3c4652 70%, #647180 82%, #242b33 100%)',
  },
] as const;

export const FINISH_FAMILY_CARDS: readonly FinishFamilyCard[] = [
  {
    slug: 'pvd-glossy',
    title: 'PVD Glossy',
    shadeSummary: '25 Mirror Shades · High-Reflectivity Finish',
    startingPricePaise: 174900,
    swatchHex: '#C8A24A',
    gradientStyle:
      'linear-gradient(155deg, #3c3118 0%, #7f652c 36%, #d5b25f 58%, #3c3018 82%, #0b1016 100%)',
  },
  {
    slug: 'pvd-matte',
    title: 'PVD Matte',
    shadeSummary: '25 Satin Shades · Low-Glare Architectural',
    startingPricePaise: 174900,
    swatchHex: '#B89652',
    gradientStyle:
      'linear-gradient(155deg, #2b241d 0%, #69543e 42%, #9e815c 68%, #2a2219 86%, #0b1016 100%)',
  },
  {
    slug: 'metallic-twin',
    title: 'Metallic Twin',
    shadeSummary: '3 Metallic Shades · 1 Ltr Twin Pack',
    startingPricePaise: 239900,
    swatchHex: '#C5A888',
    gradientStyle:
      'linear-gradient(155deg, #222931 0%, #6d7883 34%, #c9b59e 60%, #4b4744 82%, #0b1016 100%)',
  },
  {
    slug: 'antique-finishes',
    title: 'Antique Finishes',
    shadeSummary: '10 Aged Shades (A01–A10) · Brushed Bronze',
    startingPricePaise: 379900,
    swatchHex: '#7A5B36',
    gradientStyle:
      'linear-gradient(155deg, #1b150f 0%, #5b4428 40%, #987548 64%, #2d2115 84%, #0b1016 100%)',
  },
] as const;

export const PROOF_STRIP_FACTS = [
  { metric: '48 Hrs', title: 'Kanpur Dispatch', sub: 'Packed and shipped pan-India' },
  { metric: 'On-Site', title: 'Zero Dismantling', sub: 'Applies on installed SS 202, 304 & 316' },
  { metric: '100% GST', title: 'Proper Tax Billing', sub: 'HSN-coded invoices on every order' },
  {
    metric: '₹499–₹11,999',
    title: 'Factory-Direct Pricing',
    sub: '250 ml retail care to 5 Ltr bulk packs',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Direct from Our Kanpur Plant',
    body: 'Formulated and packed in-house at Jarauli Phase 1, Kanpur Nagar — consistent batch matching and factory-direct rates with zero distributor markup.',
  },
  {
    num: '02',
    title: 'No Removal or Vacuum Tanks',
    body: 'Traditional PVD requires uninstalling heavy railings and shipping them to a coating chamber. Steel Coat sprays directly on installed steel on site.',
  },
  {
    num: '03',
    title: 'Built for Retail & GST Bulk',
    body: 'Start with a single 500 ml twin pack for touch-ups or order 5 Ltr commercial packs with proper GST tax invoicing for project billing.',
  },
  {
    num: '04',
    title: 'Sealed & Directly Supported',
    body: 'Every PVD shade pairs with Clear Lock Anti-Scratch Topcoat for high-touch durability, backed by direct phone and WhatsApp guidance before you spray.',
  },
] as const;

export const COMPANION_CATEGORIES = [
  {
    slug: 'clear-coat-and-kits',
    title: 'Clear Lock & Kits',
    summary: 'Protective anti-scratch topcoat & complete application kits',
    startingPricePaise: 149900,
  },
  {
    slug: 'glossic-care',
    title: 'Glossic™ Surface Care',
    summary: 'Streak-free polish and maintenance for stainless steel',
    startingPricePaise: 49900,
  },
] as const;
