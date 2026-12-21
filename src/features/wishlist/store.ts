'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Client wishlist store: product IDs ONLY (no prices/stock/PII).
 */
interface WishlistState {
  productIds: readonly string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (productId) =>
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        })),
      has: (productId) => get().productIds.includes(productId),
    }),
    {
      name: 'gatimaan-wishlist-ids',
      partialize: (state) => ({ productIds: state.productIds }),
    },
  ),
);
