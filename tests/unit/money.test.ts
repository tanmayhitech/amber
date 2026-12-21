import { describe, expect, it } from 'vitest';
import {
  assertPaise,
  computeGstSplit,
  formatDisplayPrice,
  formatInrFromPaise,
} from '@/lib/format/money';

describe('assertPaise', () => {
  it('accepts zero and positive safe integers', () => {
    expect(assertPaise(0)).toBe(0);
    expect(assertPaise(174900)).toBe(174900);
  });

  it('rejects negative values, floats, NaN, and Infinity', () => {
    expect(() => assertPaise(-1)).toThrow();
    expect(() => assertPaise(199.5)).toThrow();
    expect(() => assertPaise(Number.NaN)).toThrow();
    expect(() => assertPaise(Number.POSITIVE_INFINITY)).toThrow();
  });
});

describe('formatInrFromPaise', () => {
  it('formats whole rupee prices without trailing decimals', () => {
    expect(formatInrFromPaise(49900)).toBe('₹499');
    expect(formatInrFromPaise(1199900)).toBe('₹11,999');
    expect(formatInrFromPaise(12345600)).toBe('₹1,23,456');
  });

  it('formats fractional paise with two decimals', () => {
    expect(formatInrFromPaise(174950)).toBe('₹1,749.50');
  });
});

describe('formatDisplayPrice', () => {
  const rates = { USD: 0.012, AED: 0.044, EUR: 0.011, GBP: 0.0095 } as const;

  it('delegates INR formatting directly', () => {
    expect(formatDisplayPrice(239900, 'INR', rates)).toBe('₹2,399');
  });

  it('formats display FX currencies as rounded whole units', () => {
    expect(formatDisplayPrice(100000, 'USD', rates)).toBe('$12');
    expect(formatDisplayPrice(100000, 'EUR', rates)).toBe('€11');
  });

  it('rejects invalid FX rates', () => {
    expect(() => formatDisplayPrice(100000, 'USD', { ...rates, USD: 0 })).toThrow();
  });
});

describe('computeGstSplit', () => {
  it('splits intra-state tax-inclusive 18% GST into CGST + SGST with exact gross sum', () => {
    const result = computeGstSplit({
      lineAmountPaise: 118000,
      gstRateBps: 1800,
      buyerStateCode: '09',
      sellerStateCode: '09',
      inclusive: true,
    });
    expect(result.taxablePaise).toBe(100000);
    expect(result.cgstPaise).toBe(9000);
    expect(result.sgstPaise).toBe(9000);
    expect(result.igstPaise).toBe(0);
    expect(result.totalTaxPaise).toBe(18000);
    expect(result.grossPaise).toBe(118000);
  });

  it('allocates odd-paise remainder to SGST so CGST + SGST === totalTaxPaise', () => {
    const result = computeGstSplit({
      lineAmountPaise: 10001,
      gstRateBps: 1800,
      buyerStateCode: '09',
      sellerStateCode: '09',
      inclusive: false,
    });
    expect(result.cgstPaise + result.sgstPaise).toBe(result.totalTaxPaise);
    expect(result.grossPaise).toBe(result.taxablePaise + result.totalTaxPaise);
  });

  it('applies IGST for inter-state orders', () => {
    const result = computeGstSplit({
      lineAmountPaise: 100000,
      gstRateBps: 1800,
      buyerStateCode: '27',
      sellerStateCode: '09',
      inclusive: false,
    });
    expect(result.cgstPaise).toBe(0);
    expect(result.sgstPaise).toBe(0);
    expect(result.igstPaise).toBe(18000);
    expect(result.grossPaise).toBe(118000);
  });

  it('rejects out-of-range GST rates', () => {
    expect(() =>
      computeGstSplit({
        lineAmountPaise: 100000,
        gstRateBps: 3000,
        buyerStateCode: '09',
      }),
    ).toThrow();
  });
});
