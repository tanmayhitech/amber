import {
  ANTIQUE_PACK_OPTIONS,
  ANTIQUE_SHADES,
  GLOSSY_SHADES,
  MATTE_SHADES,
  PVD_RANGE_PACK_OPTIONS,
  type FinishFamilyKind,
  type FinishGallerySample,
  type FinishPackId,
  type FinishRangeConfig,
  type FinishShade,
} from '@/features/catalog/shades';

export const ANTIQUE_SAMPLE_GALLERY: readonly FinishGallerySample[] = [
  {
    id: 'hardware',
    label: 'Hardware & Pulls',
    src: '/preview/poster-antique-hq.webp',
    alt: 'Brushed antique architectural cabinet hardware finished with Steel Coat',
    objectPosition: '50% 45%',
  },
  {
    id: 'bars',
    label: 'Handles & Bars',
    src: '/preview/space-hardware-hq.webp',
    alt: 'Architectural door handles and square bars coated in brushed metallic tones',
    objectPosition: '50% 50%',
  },
  {
    id: 'lobby',
    label: 'Railings & Screens',
    src: '/preview/space-lobby-hq.webp',
    alt: 'Architectural lobby metal railings and lift trims finished cleanly on site',
    objectPosition: '50% 50%',
  },
];

export const GLOSSY_SAMPLE_GALLERY: readonly FinishGallerySample[] = [
  {
    id: 'lever',
    label: 'Mirror Door Handle',
    src: '/preview/poster-glossy-v3.webp',
    alt: 'Mirror-gloss Steel Coat lever handle mounted on architectural fluted panel',
    objectPosition: '50% 34%',
  },
  {
    id: 'staircase',
    label: 'Mirror Railings',
    src: '/preview/why-plant-hq.webp',
    alt: 'Mirror-polished PVD staircase handrail coated directly on site',
    objectPosition: '76% 50%',
  },
  {
    id: 'bars',
    label: 'Profiles & Pulls',
    src: '/preview/space-hardware-hq.webp',
    alt: 'Glossy metallic pull bars and architectural stainless profiles',
    objectPosition: '50% 50%',
  },
];

export const MATTE_SAMPLE_GALLERY: readonly FinishGallerySample[] = [
  {
    id: 'lever',
    label: 'Satin Matte Handle',
    src: '/preview/poster-matte-hq.webp',
    alt: 'PVD-look satin matte lever handle mounted on brushed fluted panel',
    objectPosition: '50% 50%',
  },
  {
    id: 'plates',
    label: 'Matte Finish Bars',
    src: '/preview/poster-metallic-hq.webp',
    alt: 'Satin matte metallic architectural bar samples on dark slate',
    objectPosition: '50% 42%',
  },
  {
    id: 'hardware',
    label: 'Architectural Hardware',
    src: '/preview/space-hardware-hq.webp',
    alt: 'Satin matte door handles, square tubes, and rails',
    objectPosition: '50% 50%',
  },
];

export const FINISH_RANGE_CONFIGS: Record<FinishFamilyKind, FinishRangeConfig> = {
  glossy: {
    family: 'glossy',
    slug: 'pvd-glossy',
    seriesBadge: 'Steel Coat® Mirror Gloss',
    breadcrumbTitle: 'Steel Coat® Mirror Gloss',
    radioLabel: 'Mirror Gloss finish shades (25 colors)',
    cartSkuSuffix: 'Mirror Gloss',
    cartImageSrc: '/preview/poster-glossy-v3.webp',
    shades: GLOSSY_SHADES,
    packOptions: PVD_RANGE_PACK_OPTIONS,
    gallerySamples: GLOSSY_SAMPLE_GALLERY,
  },
  matte: {
    family: 'matte',
    slug: 'pvd-matte',
    seriesBadge: 'Steel Coat® PVD Matte',
    breadcrumbTitle: 'Steel Coat® PVD Matte',
    radioLabel: 'PVD Matte finish shades (25 colors)',
    cartSkuSuffix: 'PVD Matte',
    cartImageSrc: '/preview/poster-matte-hq.webp',
    shades: MATTE_SHADES,
    packOptions: PVD_RANGE_PACK_OPTIONS,
    gallerySamples: MATTE_SAMPLE_GALLERY,
  },
  antique: {
    family: 'antique',
    slug: 'antique-finishes',
    seriesBadge: 'Steel Coat® Antique Series',
    breadcrumbTitle: 'Steel Coat® Antique Series',
    radioLabel: 'Antique finish shades (10 colors)',
    cartSkuSuffix: 'Antique',
    cartImageSrc: '/preview/poster-antique-hq.webp',
    shades: ANTIQUE_SHADES,
    packOptions: ANTIQUE_PACK_OPTIONS,
    gallerySamples: ANTIQUE_SAMPLE_GALLERY,
  },
};

export function resolveFinishFamilyBySlug(slug: string): FinishFamilyKind | null {
  if (slug === 'pvd-glossy') return 'glossy';
  if (slug === 'pvd-matte') return 'matte';
  if (slug === 'antique-finishes') return 'antique';
  return null;
}

export function buildShadeOrbBackground(shade: FinishShade, family: FinishFamilyKind): string {
  if (family === 'glossy') {
    return [
      'linear-gradient(125deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.06) 24%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0) 64%, rgba(0,0,0,0.20) 100%)',
      `linear-gradient(145deg, ${shade.highlightHex} 0%, ${shade.midHex} 52%, ${shade.shadowHex} 100%)`,
    ].join(', ');
  }
  if (family === 'matte') {
    return [
      'repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)',
      `linear-gradient(135deg, ${shade.highlightHex} 0%, ${shade.midHex} 56%, ${shade.shadowHex} 100%)`,
    ].join(', ');
  }
  return [
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.055) 0px, rgba(255,255,255,0.055) 1px, rgba(0,0,0,0.045) 1px, rgba(0,0,0,0.045) 2px)',
    `linear-gradient(135deg, ${shade.highlightHex} 0%, ${shade.midHex} 54%, ${shade.shadowHex} 100%)`,
  ].join(', ');
}

export function buildAntiqueOrbBackground(shade: FinishShade): string {
  return buildShadeOrbBackground(shade, 'antique');
}

export function makeFinishCartVariantId(
  family: FinishFamilyKind,
  shadeCode: string,
  packId: FinishPackId,
): string {
  return `${family}-${shadeCode.toLowerCase()}-${packId}`;
}

export function makeAntiqueCartVariantId(shadeCode: string, packId: FinishPackId): string {
  return makeFinishCartVariantId('antique', shadeCode, packId);
}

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
