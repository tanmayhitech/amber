import { COMMERCE_CONFIG } from '@/config/commerce';
import { assertPaise } from '@/lib/format/money';

/**
 * Pure integer-paise shipping & subtotal preview helpers.
 * Server RPC `create_order_atomic` always remains the sole authority.
 */

export function calculateShippingPaise(subtotalPaise: number, totalWeightGrams: number): number {
  assertPaise(subtotalPaise, 'subtotalPaise');
  if (subtotalPaise === 0) return 0;

  if (
    COMMERCE_CONFIG.freeShippingThresholdPaise !== null &&
    subtotalPaise >= COMMERCE_CONFIG.freeShippingThresholdPaise
  ) {
    return 0;
  }

  for (const slab of COMMERCE_CONFIG.weightSlabsPaise) {
    if (totalWeightGrams <= slab.maxWeightGrams) {
      return slab.feePaise;
    }
  }

  return COMMERCE_CONFIG.flatShippingFeePaise ?? 0;
}
