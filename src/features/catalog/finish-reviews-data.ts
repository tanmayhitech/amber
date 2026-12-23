import type { FinishFamilyKind } from '@/features/catalog/shades';

export const RATING_BARS = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 8 },
  { stars: 3, pct: 0 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
] as const;

export interface ReviewCardEntry {
  readonly id: string;
  readonly photoSrc: string;
  readonly photoAlt: string;
  readonly shadeCode: string;
  readonly tag: string;
  readonly title: string;
  readonly body: string;
  readonly reviewer: string;
  readonly role: string;
  readonly initials: string;
}

export const REVIEWS_BY_FAMILY: Record<FinishFamilyKind, readonly ReviewCardEntry[]> = {
  glossy: [
    {
      id: 'gl-1',
      photoSrc: '/preview/poster-glossy-v3.webp',
      photoAlt: 'Mirror 24K gold lever handle coated in Steel Coat Glossy PVD',
      shadeCode: 'G01',
      tag: 'Lobby Lever Set',
      title: 'Liquid-mirror reflection on installed levers',
      body: 'Applied directly onto satin SS 304 handles and lift jambs. Touch-dry in 15 minutes with bright gold clarity once sealed with Clear Lock.',
      reviewer: 'Contracting Desk',
      role: 'Hospitality Metalwork · Delhi NCR',
      initials: 'MC',
    },
    {
      id: 'gl-2',
      photoSrc: '/preview/space-lobby-hq.webp',
      photoAlt: 'Mirror Rose Gold architectural lobby railing installation',
      shadeCode: 'G05',
      tag: 'Hotel Atrium',
      title: 'Consistent mirror Rose Gold across 40m rails',
      body: 'Zero vacuum chamber delay for welded lobby handrails. Two overlapping mist coats matched bespoke elevator trim plates evenly.',
      reviewer: 'Architecture Practice',
      role: 'Design Studio · Bengaluru',
      initials: 'IA',
    },
    {
      id: 'gl-3',
      photoSrc: '/preview/why-plant-hq.webp',
      photoAlt: 'Fluted panel and mirror gold staircase balustrade finished on site',
      shadeCode: 'G18',
      tag: '5 Ltr Commercial',
      title: 'Custom architectural shades shipped from Kanpur',
      body: 'Ordered twin 5 Ltr cans for custom showroom screens and pillars. Sealed dispatch within 48 hours with HSN GST tax invoice.',
      reviewer: 'Commercial Supply',
      role: 'Architectural Trade · Mumbai',
      initials: 'TS',
    },
  ],
  matte: [
    {
      id: 'mt-1',
      photoSrc: '/preview/poster-matte-hq.webp',
      photoAlt: 'Satin matte rose gold door handle mounted on fluted panel',
      shadeCode: 'M05',
      tag: 'Door Hardware',
      title: 'Silky glare-free PVD satin finish on site',
      body: 'Delivered an understated matte architectural sheen over bare stainless door levers with zero streak marks and rapid 15-minute handling.',
      reviewer: 'Architecture Practice',
      role: 'Design Studio · Pune',
      initials: 'IA',
    },
    {
      id: 'mt-2',
      photoSrc: '/preview/poster-metallic-hq.webp',
      photoAlt: 'Brushed satin architectural profile bars in Dark Gold and Champagne tones',
      shadeCode: 'M25',
      tag: 'Luxury Joinery',
      title: 'Deep Black Gold contrast without anodizing wait',
      body: 'Coated sliding glass channels and minimalist partition frames right before handover. Even satin depth under warm architectural spot lighting.',
      reviewer: 'Contracting Desk',
      role: 'Facade Engineering · Hyderabad',
      initials: 'MC',
    },
    {
      id: 'mt-3',
      photoSrc: '/preview/space-hardware-hq.webp',
      photoAlt: 'Matched satin matte door handles and square bars on basalt',
      shadeCode: 'M02',
      tag: '5 Ltr Bulk',
      title: 'Batch-to-batch shade match across repeat orders',
      body: 'Reordered 5 Ltr containers mid-project for wardrobe pulls and rail trims. Kanpur plant batches matched the initial trial tin cleanly.',
      reviewer: 'Commercial Supply',
      role: 'Hardware Dealer · Ahmedabad',
      initials: 'TS',
    },
  ],
  antique: [
    {
      id: 'site-1',
      photoSrc: '/preview/space-lobby-hq.webp',
      photoAlt: 'Architectural stainless steel staircase railing coated in warm metallic finish',
      shadeCode: 'A02',
      tag: 'Staircase Railings',
      title: 'Zero dismantling on welded SS 304 railings',
      body: 'Sprayed two smooth overlapping passes directly across existing lobby balusters. Dried to handle in 15 minutes with uniform antique bronze depth.',
      reviewer: 'Contracting Desk',
      role: 'Metalwork Team · Delhi NCR',
      initials: 'MC',
    },
    {
      id: 'site-2',
      photoSrc: '/preview/space-hardware-hq.webp',
      photoAlt: 'Interior architectural door pull bars in brushed satin antique gold tone',
      shadeCode: 'A01',
      tag: 'Door Hardware',
      title: 'True brushed 24K heirloom tone across batches',
      body: 'Matched bespoke cabinet handles and lift door trims without stripping plates. Sealed high-touch pulls with Clear Lock GI11 for daily durability.',
      reviewer: 'Architecture Practice',
      role: 'Design Studio · Jaipur',
      initials: 'IA',
    },
    {
      id: 'site-3',
      photoSrc: '/preview/poster-antique-hq.webp',
      photoAlt: 'Oiled dark bronze architectural hardware bars finished in Dark Antique tone',
      shadeCode: 'A07',
      tag: '5 Ltr Commercial',
      title: 'Reliable Kanpur dispatch with clean GST billing',
      body: 'Ordered 5 Ltr bulk drums for hotel corridor profiles. Seal-packed containers arrived within 48 hours with proper HSN invoices included.',
      reviewer: 'Commercial Supply',
      role: 'Architectural Trade · Mumbai',
      initials: 'TS',
    },
  ],
};
