export type FinishFamilyKind = 'glossy' | 'matte' | 'antique';

export type FinishPackId = '500ml' | '1ltr' | '5ltr' | '1ltr-kit';

export interface FinishShade {
  readonly code: string;
  readonly name: string;
  readonly summary: string;
  readonly highlightHex: string;
  readonly midHex: string;
  readonly shadowHex: string;
  readonly sampleFilter: string;
  readonly tintBlendMode: 'soft-light' | 'color';
  readonly tintOpacity: number;
}

export interface FinishPackOption {
  readonly id: FinishPackId;
  readonly label: string;
  readonly pricePaise: number | null;
  readonly note: string;
}

export interface FinishGallerySample {
  readonly id: string;
  readonly label: string;
  readonly src: string;
  readonly alt: string;
  readonly objectPosition?: string;
}

export interface FinishRangeConfig {
  readonly family: FinishFamilyKind;
  readonly slug: 'pvd-glossy' | 'pvd-matte' | 'antique-finishes';
  readonly seriesBadge: string;
  readonly breadcrumbTitle: string;
  readonly radioLabel: string;
  readonly cartSkuSuffix: string;
  readonly cartImageSrc: string;
  readonly shades: readonly FinishShade[];
  readonly packOptions: readonly FinishPackOption[];
  readonly gallerySamples: readonly FinishGallerySample[];
}

export type AntiqueShade = FinishShade;
export type AntiquePackOption = FinishPackOption;

interface PvdShadeSpec {
  readonly num: number;
  readonly name: string;
  readonly useTag: string;
  readonly glossyHex: readonly [string, string, string];
  readonly matteHex: readonly [string, string, string];
  readonly filter: string;
  readonly blendMode: 'soft-light' | 'color';
  readonly blendOpacity: number;
}

// prettier-ignore
const PVD_25_SPECS: readonly PvdShadeSpec[] = [
  { num: 1, name: '24 K Gold', useTag: 'staircase balustrades, showrooms, and grand hotel doors', glossyHex: ['#FFF7BD', '#F0AF08', '#833F00'], matteHex: ['#FCE57B', '#D59C18', '#795003'], filter: 'saturate(1.16) brightness(1.03) contrast(1.03)', blendMode: 'soft-light', blendOpacity: 0.24 },
  { num: 2, name: 'Antique Gold', useTag: 'classic trim molding, brass accents, and wardrobe rails', glossyHex: ['#FFF4CC', '#CFA958', '#614209'], matteHex: ['#F0DFAA', '#C4A154', '#6C541B'], filter: 'saturate(0.90) brightness(1.02) contrast(1.00)', blendMode: 'color', blendOpacity: 0.45 },
  { num: 3, name: 'Dark Gold', useTag: 'exterior entrance gates, lobby frames, and statement pillars', glossyHex: ['#FFE58C', '#CE7B0C', '#5C2200'], matteHex: ['#F5C452', '#BA7814', '#5A3203'], filter: 'hue-rotate(-8deg) saturate(1.22) brightness(0.93) contrast(1.08)', blendMode: 'color', blendOpacity: 0.48 },
  { num: 4, name: 'Champagne Gold', useTag: 'minimalist lift surrounds, kitchen channels, and mirrors', glossyHex: ['#FFFCF6', '#DFC0A0', '#705032'], matteHex: ['#F8F0E3', '#D4BE9C', '#866D4B'], filter: 'grayscale(0.45) brightness(1.08) contrast(0.98)', blendMode: 'color', blendOpacity: 0.62 },
  { num: 5, name: 'Rose Gold', useTag: 'luxury SS 304 railings, fluted wall strips, and pull handles', glossyHex: ['#FFF0EA', '#EA8E7A', '#801F20'], matteHex: ['#F8CEC0', '#D6886D', '#843B29'], filter: 'grayscale(0.55) contrast(1.04) brightness(1.00)', blendMode: 'color', blendOpacity: 0.85 },
  { num: 6, name: 'Deep Rose Gold', useTag: 'boutique facades, jewellery display trims, and cabinet pulls', glossyHex: ['#FFF0F8', '#E36094', '#8B1242'], matteHex: ['#F5B9C8', '#CA607B', '#702037'], filter: 'grayscale(0.75) contrast(1.06) brightness(0.96)', blendMode: 'color', blendOpacity: 0.88 },
  { num: 7, name: 'Copper Gold', useTag: 'warm hospitality partitioning, brackets, and column cladding', glossyHex: ['#FFE8B2', '#DF7D1B', '#7B2A00'], matteHex: ['#F8CC86', '#C87628', '#6A3309'], filter: 'grayscale(0.35) contrast(1.05) brightness(0.97)', blendMode: 'color', blendOpacity: 0.72 },
  { num: 8, name: 'Bright Copper', useTag: 'feature restaurant counters, bar trims, and sculptural screens', glossyHex: ['#FFE4C5', '#EE6E24', '#822302'], matteHex: ['#F7B478', '#D36222', '#732606'], filter: 'grayscale(0.48) contrast(1.06) brightness(0.98)', blendMode: 'color', blendOpacity: 0.82 },
  { num: 9, name: 'Red Copper', useTag: 'bold statement entrances, reception screens, and designer levers', glossyHex: ['#FFD8C4', '#DF3516', '#730800'], matteHex: ['#EE8B6E', '#C23519', '#5F0E03'], filter: 'grayscale(0.85) contrast(1.10) brightness(0.94)', blendMode: 'color', blendOpacity: 0.90 },
  { num: 10, name: 'Deep Copper', useTag: 'heritage wooden-door hardware, dark lobbies, and outdoor gates', glossyHex: ['#F3C2AA', '#8A462B', '#3A1508'], matteHex: ['#CFA28A', '#75412A', '#35180D'], filter: 'grayscale(0.65) contrast(1.14) brightness(0.80)', blendMode: 'color', blendOpacity: 0.84 },
  { num: 11, name: 'Antique Copper', useTag: 'villa pergolas, vintage brass fittings, and wall mullions', glossyHex: ['#F7C59E', '#AA6034', '#4E210D'], matteHex: ['#E4AE89', '#9B5833', '#492510'], filter: 'grayscale(0.55) contrast(1.08) brightness(0.90)', blendMode: 'color', blendOpacity: 0.82 },
  { num: 12, name: 'Wine', useTag: 'luxury hotel corridors, lounge dividers, and accent handles', glossyHex: ['#FFBBE0', '#CF196B', '#5D0227'], matteHex: ['#DB7698', '#93294E', '#450B21'], filter: 'grayscale(0.95) contrast(1.10) brightness(0.92)', blendMode: 'color', blendOpacity: 0.92 },
  { num: 13, name: 'Burgundy', useTag: 'executive cabin joinery, hospitality doors, and fluted trim', glossyHex: ['#F5AFD2', '#A01550', '#44041D'], matteHex: ['#CE6A81', '#791C36', '#370815'], filter: 'grayscale(0.95) contrast(1.12) brightness(0.86)', blendMode: 'color', blendOpacity: 0.92 },
  { num: 14, name: 'Dark Red', useTag: 'retail flagships, statement portals, and brushed metal art', glossyHex: ['#FFB8B0', '#C41410', '#560200'], matteHex: ['#E46B64', '#A31914', '#4B0604'], filter: 'grayscale(0.94) contrast(1.12) brightness(0.90)', blendMode: 'color', blendOpacity: 0.92 },
  { num: 15, name: 'Olive Green', useTag: 'biophilic lobby screens, planter frames, and custom cabinets', glossyHex: ['#F8F6A4', '#B5AA18', '#4F4803'], matteHex: ['#DFDA88', '#9B9638', '#474413'], filter: 'grayscale(0.92) contrast(1.06) brightness(0.98)', blendMode: 'color', blendOpacity: 0.92 },
  { num: 16, name: 'Gold Green', useTag: 'sunlit conservatory profiles, brass-toned grilles, and decor bars', glossyHex: ['#FFF8AC', '#D2BE0B', '#5D4C00'], matteHex: ['#EFE588', '#B4A424', '#5A4E0A'], filter: 'grayscale(0.86) contrast(1.06) brightness(1.02)', blendMode: 'color', blendOpacity: 0.90 },
  { num: 17, name: 'Antique Green', useTag: 'courtyard railings, heritage window frames, and brass hardware', glossyHex: ['#E4EFCB', '#738B42', '#283D10'], matteHex: ['#C4CCAE', '#6D7B50', '#313B20'], filter: 'grayscale(0.95) contrast(1.08) brightness(0.92)', blendMode: 'color', blendOpacity: 0.92 },
  { num: 18, name: 'Dark Green', useTag: 'botanical hotel facades, custom wardrobes, and designer pulls', glossyHex: ['#B8F2C2', '#0E8431', '#033110'], matteHex: ['#8EC39C', '#266C41', '#0D341C'], filter: 'grayscale(0.98) contrast(1.12) brightness(0.88)', blendMode: 'color', blendOpacity: 0.94 },
  { num: 19, name: 'Forest Green', useTag: 'contemporary partitions, elevator panels, and luxury bath rails', glossyHex: ['#BDF9EA', '#0B946B', '#02412A'], matteHex: ['#82CEC1', '#177C6C', '#0A3D35'], filter: 'grayscale(0.98) contrast(1.10) brightness(0.90)', blendMode: 'color', blendOpacity: 0.94 },
  { num: 20, name: 'Bronze', useTag: 'sliding window frames, timber-matched hardware, and handrails', glossyHex: ['#FFE6BC', '#D18230', '#643108'], matteHex: ['#EDC496', '#B5723B', '#5A3111'], filter: 'hue-rotate(-10deg) saturate(1.05) brightness(0.92) contrast(1.06)', blendMode: 'color', blendOpacity: 0.50 },
  { num: 21, name: 'Dark Bronze', useTag: 'exterior aluminum fenestration, lift frames, and door hardware', glossyHex: ['#D9916A', '#6D321A', '#2C1208'], matteHex: ['#B48A6D', '#5C3A25', '#2A180E'], filter: 'grayscale(0.68) contrast(1.16) brightness(0.76)', blendMode: 'color', blendOpacity: 0.80 },
  { num: 22, name: 'Antique Bronze', useTag: 'classic stair spindles, fluted profiles, and cabinet hardware', glossyHex: ['#F4A96E', '#9B5020', '#461E07'], matteHex: ['#CE9C6B', '#855228', '#3D220D'], filter: 'hue-rotate(-12deg) saturate(0.95) brightness(0.85) contrast(1.08)', blendMode: 'color', blendOpacity: 0.60 },
  { num: 23, name: 'Olive Bronze', useTag: 'European cabinetry trims, architectural grilles, and rails', glossyHex: ['#E8D080', '#92741C', '#423004'], matteHex: ['#C6BA84', '#796A32', '#393112'], filter: 'grayscale(0.80) contrast(1.08) brightness(0.90)', blendMode: 'color', blendOpacity: 0.82 },
  { num: 24, name: 'Black Copper', useTag: 'monochrome penthouse rails, dark lift doors, and studio fixtures', glossyHex: ['#C7A59D', '#523F3B', '#181210'], matteHex: ['#A29894', '#48403C', '#181412'], filter: 'grayscale(0.92) contrast(1.18) brightness(0.68)', blendMode: 'color', blendOpacity: 0.72 },
  { num: 25, name: 'Black Gold', useTag: 'ultra-modern obsidian metalwork with warm metallic rim depth', glossyHex: ['#DEC068', '#2A2413', '#080703'], matteHex: ['#AD9960', '#322E22', '#0D0C08'], filter: 'grayscale(0.88) contrast(1.22) brightness(0.62)', blendMode: 'color', blendOpacity: 0.65 },
] as const;

function mapPvdShades(mode: 'glossy' | 'matte'): readonly FinishShade[] {
  const prefix = mode === 'glossy' ? 'G' : 'M';
  return PVD_25_SPECS.map((item) => {
    const [highlightHex, midHex, shadowHex] = mode === 'glossy' ? item.glossyHex : item.matteHex;
    return {
      code: `${prefix}${String(item.num).padStart(2, '0')}`,
      name: item.name,
      summary: `Engineered for ${item.useTag}.`,
      highlightHex,
      midHex,
      shadowHex,
      sampleFilter: item.filter,
      tintBlendMode: item.blendMode,
      tintOpacity: item.blendOpacity,
    };
  });
}

export const GLOSSY_SHADES: readonly FinishShade[] = mapPvdShades('glossy');
export const MATTE_SHADES: readonly FinishShade[] = mapPvdShades('matte');

export const ANTIQUE_SHADES: readonly FinishShade[] = [
  {
    code: 'A01',
    name: 'Antique Gold',
    summary: 'Warm brushed 24K antique gold coating for gates, lobbies, and steel railings.',
    highlightHex: '#F5DC86',
    midHex: '#BD8A2A',
    shadowHex: '#593B09',
    sampleFilter: 'saturate(1.14) brightness(1.03) contrast(1.02)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A02',
    name: 'Antique Bronze',
    summary: 'Rich burnished bronze tone crafted for door handles, lift jambs, and panels.',
    highlightHex: '#E5A672',
    midHex: '#9C5C34',
    shadowHex: '#47220D',
    sampleFilter: 'hue-rotate(-10deg) saturate(1.08) brightness(0.94) contrast(1.05)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A03',
    name: 'Antique Copper',
    summary: 'Aged architectural copper spray finish with warm satin metallic depth.',
    highlightHex: '#EE9966',
    midHex: '#B25225',
    shadowHex: '#541E08',
    sampleFilter: 'hue-rotate(-18deg) saturate(1.24) brightness(0.96) contrast(1.06)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A04',
    name: 'Antique Brass',
    summary: 'Muted champagne-olive brushed brass tailored for cabinetry and trim profiles.',
    highlightHex: '#E8DE92',
    midHex: '#AAA04A',
    shadowHex: '#4C461A',
    sampleFilter: 'hue-rotate(11deg) saturate(0.88) brightness(1.04) contrast(0.98)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A05',
    name: 'Antique Silver',
    summary: 'Cool brushed pewter silver finish for minimal doors, louvers, and SS rails.',
    highlightHex: '#F3F5F8',
    midHex: '#9CA2AA',
    shadowHex: '#454951',
    sampleFilter: 'grayscale(0.94) brightness(1.10) contrast(1.06)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A06',
    name: 'Antique Brown',
    summary: 'Deep espresso bronze spray finish built for exterior facades and balconies.',
    highlightHex: '#C28E70',
    midHex: '#704530',
    shadowHex: '#2E190F',
    sampleFilter: 'hue-rotate(-14deg) saturate(0.76) brightness(0.78) contrast(1.10)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A07',
    name: 'Dark Antique',
    summary: 'Smoky oiled charcoal-bronze coating for clean monochrome hardware.',
    highlightHex: '#B3A79D',
    midHex: '#5F554D',
    shadowHex: '#221D1A',
    sampleFilter: 'grayscale(0.76) brightness(0.76) contrast(1.14)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A08',
    name: 'Vintage Brass',
    summary: 'Honeyed heritage brass finish suited to villa gates and carved grilles.',
    highlightHex: '#F0CC70',
    midHex: '#AE852A',
    shadowHex: '#523B09',
    sampleFilter: 'hue-rotate(3deg) saturate(1.18) brightness(0.99) contrast(1.04)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A09',
    name: 'Rustic Bronze',
    summary: 'Weathered amber bronze coating for heritage doors and architectural columns.',
    highlightHex: '#D1975C',
    midHex: '#885425',
    shadowHex: '#3B2009',
    sampleFilter: 'hue-rotate(-11deg) saturate(0.96) brightness(0.86) contrast(1.08)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
  {
    code: 'A10',
    name: 'Old Brass',
    summary: 'Classic aged olive-brass patina formulated for European hardware and fittings.',
    highlightHex: '#C4BB73',
    midHex: '#7C753A',
    shadowHex: '#363315',
    sampleFilter: 'hue-rotate(19deg) saturate(0.74) brightness(0.91) contrast(1.05)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.22,
  },
];

export const PVD_RANGE_PACK_OPTIONS: readonly FinishPackOption[] = [
  { id: '500ml', label: '500 ml', pricePaise: 174900, note: '500 ml (2 pcs) · GST incl.' },
  { id: '1ltr', label: '1 Ltr', pricePaise: 289900, note: '1 Ltr (2 pcs) · Popular Size' },
  { id: '5ltr', label: '5 Ltr', pricePaise: 1199900, note: '5 Ltr (2 pcs) · Commercial Pack' },
];

export const ANTIQUE_PACK_OPTIONS: readonly FinishPackOption[] = [
  {
    id: '1ltr-kit',
    label: '1 Ltr Kit',
    pricePaise: 379900,
    note: 'Factory-direct kit · GST incl.',
  },
  { id: '500ml', label: '500 ml', pricePaise: null, note: 'Trial pack · Trade desk rate' },
  { id: '5ltr', label: '5 Ltr', pricePaise: null, note: 'Commercial batch · B2B rate' },
];
