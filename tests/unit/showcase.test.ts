import { describe, expect, it } from 'vitest';
import {
  ANTIQUE_SHADES,
  makeAntiqueCartVariantId,
  resolveCartLineDisplay,
} from '@/features/catalog/showcase';

describe('Antique Series showcase & cart resolution', () => {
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

  it('resolves every A01–A10 1 Ltr Kit variant ID cleanly for cart rendering', () => {
    for (const shade of ANTIQUE_SHADES) {
      expect(shade.bestFor.length).toBeGreaterThan(8);
      const variantId = makeAntiqueCartVariantId(shade.code, '1ltr-kit');
      const resolved = resolveCartLineDisplay(variantId);
      expect(resolved).not.toBeNull();
      expect(resolved?.sku).toBe(`${shade.code} · Antique`);
      expect(resolved?.pricePaise).toBe(379900);
      expect(resolved?.title).toBe(`Steel Coat ${shade.name}`);
    }
  });
});
