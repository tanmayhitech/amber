'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { COMMERCE_CONFIG } from '@/config/commerce';

/**
 * Client cart store: stores ONLY variant IDs and quantities.
 * NEVER store prices, stock, coupons, GST, orders, or auth tokens here.
 * Authoritative totals recompute strictly on the server in create_order_atomic.
 */

export interface CartLineRef {
  readonly variantId: string;
  readonly quantity: number;
}

interface CartState {
  lines: readonly CartLineRef[];
  addLine: (variantId: string, qty?: number) => void;
  setQuantity: (variantId: string, qty: number) => void;
  removeLine: (variantId: string) => void;
  clear: () => void;
}

function clampQty(qty: number): number {
  if (!Number.isFinite(qty)) return COMMERCE_CONFIG.minCartQty;
  return Math.max(
    COMMERCE_CONFIG.minCartQty,
    Math.min(COMMERCE_CONFIG.maxCartQty, Math.floor(qty)),
  );
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addLine: (variantId, qty = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.variantId === variantId);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.variantId === variantId ? { ...l, quantity: clampQty(l.quantity + qty) } : l,
              ),
            };
          }
          return { lines: [...state.lines, { variantId, quantity: clampQty(qty) }] };
        }),
      setQuantity: (variantId, qty) =>
        set((state) => {
          if (qty <= 0) {
            return { lines: state.lines.filter((l) => l.variantId !== variantId) };
          }
          return {
            lines: state.lines.map((l) =>
              l.variantId === variantId ? { ...l, quantity: clampQty(qty) } : l,
            ),
          };
        }),
      removeLine: (variantId) =>
        set((state) => ({
          lines: state.lines.filter((l) => l.variantId !== variantId),
        })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: 'gatimaan-cart-ids',
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);
