import { COMMERCE_CONFIG, type DisplayCurrency } from '@/config/commerce';

/**
 * ALL money math uses integer PAISE (1 INR = 100 paise). Never pass floats.
 */

export function assertPaise(value: number, label = 'amount'): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`Invalid ${label}: expected non-negative integer paise`);
  }
  return value;
}

export function formatInrFromPaise(paise: number): string {
  assertPaise(paise, 'paise');
  const rupees = paise / 100;
  const hasFraction = paise % 100 !== 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  }).format(rupees);
}

/** Indicative display-only conversion rates; checkout & GST always settle in INR. */
export function formatDisplayPrice(
  inrPaise: number,
  currency: DisplayCurrency,
  ratesFromInr: Readonly<Record<Exclude<DisplayCurrency, 'INR'>, number>>,
): string {
  assertPaise(inrPaise, 'inrPaise');
  if (currency === COMMERCE_CONFIG.settlementCurrency) {
    return formatInrFromPaise(inrPaise);
  }
  const rate = ratesFromInr[currency];
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error(`Invalid FX rate for ${currency}`);
  }
  const converted = Math.round((inrPaise / 100) * rate);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(converted);
}

/** Compute GST split from tax-exclusive OR tax-inclusive integer paise. */
export interface GstSplit {
  readonly taxablePaise: number;
  readonly cgstPaise: number;
  readonly sgstPaise: number;
  readonly igstPaise: number;
  readonly totalTaxPaise: number;
  readonly grossPaise: number;
}

export function computeGstSplit(params: {
  readonly lineAmountPaise: number;
  readonly gstRateBps: number; // e.g., 1800 = 18.00%
  readonly buyerStateCode: string;
  readonly sellerStateCode?: string;
  readonly inclusive?: boolean;
}): GstSplit {
  const {
    lineAmountPaise,
    gstRateBps,
    buyerStateCode,
    sellerStateCode = COMMERCE_CONFIG.indianGstStateCodeSeller,
    inclusive = COMMERCE_CONFIG.gstInclusivePricing,
  } = params;

  assertPaise(lineAmountPaise, 'lineAmountPaise');
  if (!Number.isSafeInteger(gstRateBps) || gstRateBps < 0 || gstRateBps > 2800) {
    throw new Error('gstRateBps must be between 0 and 2800');
  }

  let taxablePaise: number;
  let totalTaxPaise: number;
  if (inclusive) {
    taxablePaise = Math.round((lineAmountPaise * 10000) / (10000 + gstRateBps));
    totalTaxPaise = lineAmountPaise - taxablePaise;
  } else {
    taxablePaise = lineAmountPaise;
    totalTaxPaise = Math.round((lineAmountPaise * gstRateBps) / 10000);
  }

  const isIntraState = buyerStateCode.trim() === sellerStateCode.trim();
  if (isIntraState) {
    const cgstPaise = Math.floor(totalTaxPaise / 2);
    const sgstPaise = totalTaxPaise - cgstPaise;
    return {
      taxablePaise,
      cgstPaise,
      sgstPaise,
      igstPaise: 0,
      totalTaxPaise,
      grossPaise: taxablePaise + totalTaxPaise,
    };
  }

  return {
    taxablePaise,
    cgstPaise: 0,
    sgstPaise: 0,
    igstPaise: totalTaxPaise,
    totalTaxPaise,
    grossPaise: taxablePaise + totalTaxPaise,
  };
}
