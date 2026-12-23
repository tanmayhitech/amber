import { describe, expect, it } from 'vitest';
import {
  ANTIQUE_SHADES,
  GLOSSY_SHADES,
  MATTE_SHADES,
  makeAntiqueCartVariantId,
  makeFinishCartVariantId,
  resolveCartLineDisplay,
} from '@/features/catalog/showcase';

describe('Finish Ranges showcase & cart resolution', () => {
  it('defines all 10 verified A01–A10 Steel Coat Antique Series shades', () => {
    expect(ANTIQUE_SHADES).toHaveLength(10);
    expect(ANTIQUE_SHADES.map((s) => s.code)).toEqual([
      'A01',
      'A02',
      'A03',
      'A04',
      'A05',
      'A06',
      'A07',
      'A08',
      'A09',
      'A10',
    ]);
  });

  it('defines all 25 Mirror Gloss (G01–G25) and 25 PVD Matte (M01–M25) catalog shades', () => {
    expect(GLOSSY_SHADES).toHaveLength(25);
    expect(MATTE_SHADES).toHaveLength(25);
    expect(GLOSSY_SHADES.map((s) => s.name)).toEqual(MATTE_SHADES.map((s) => s.name));
    expect(GLOSSY_SHADES[0]).toMatchObject({ code: 'G01', name: '24 K Gold' });
    expect(GLOSSY_SHADES[24]).toMatchObject({ code: 'G25', name: 'Black Gold' });
    expect(MATTE_SHADES[0]).toMatchObject({ code: 'M01', name: '24 K Gold' });
    expect(MATTE_SHADES[24]).toMatchObject({ code: 'M25', name: 'Black Gold' });
  });

  it('resolves Antique A01–A10 1 Ltr Kit variant IDs cleanly for cart rendering', () => {
    for (const shade of ANTIQUE_SHADES) {
      expect(shade.summary.length).toBeGreaterThan(8);
      const variantId = makeAntiqueCartVariantId(shade.code, '1ltr-kit');
      const resolved = resolveCartLineDisplay(variantId);
      expect(resolved).not.toBeNull();
      expect(resolved?.sku).toBe(`${shade.code} · Antique`);
      expect(resolved?.pricePaise).toBe(379900);
      expect(resolved?.title).toBe(`Steel Coat ${shade.name}`);
    }
  });

  it('resolves all 25 Glossy & 25 Matte shades across 500 ml, 1 Ltr, and 5 Ltr pack sizes', () => {
    const expectedPrices = [
      ['500ml', 174900, '500 ml'],
      ['1ltr', 289900, '1 Ltr'],
      ['5ltr', 1199900, '5 Ltr'],
    ] as const;

    for (const shade of GLOSSY_SHADES) {
      for (const [packId, paise, label] of expectedPrices) {
        const resolved = resolveCartLineDisplay(
          makeFinishCartVariantId('glossy', shade.code, packId),
        );
        expect(resolved).toMatchObject({
          title: `Steel Coat ${shade.name}`,
          sku: `${shade.code} · Mirror Gloss`,
          sizeLabel: label,
          pricePaise: paise,
        });
      }
    }

    for (const shade of MATTE_SHADES) {
      for (const [packId, paise, label] of expectedPrices) {
        const resolved = resolveCartLineDisplay(
          makeFinishCartVariantId('matte', shade.code, packId),
        );
        expect(resolved).toMatchObject({
          title: `Steel Coat ${shade.name}`,
          sku: `${shade.code} · PVD Matte`,
          sizeLabel: label,
          pricePaise: paise,
        });
      }
    }
  });
});
