'use client';

import { useState } from 'react';
import { useCartStore } from '@/features/cart/store';

export function AddToBagButton({
  variantId,
  disabled = false,
}: {
  readonly variantId: string;
  readonly disabled?: boolean;
}) {
  const addLine = useCartStore((s) => s.addLine);
  const [added, setAdded] = useState(false);

  function handleClick() {
    addLine(variantId, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`btn-primary-lux inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[3px] px-5 text-xs font-semibold tracking-[0.08em] uppercase disabled:cursor-not-allowed disabled:bg-line disabled:bg-none disabled:text-muted disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        added ? 'is-added' : ''
      }`}
    >
      <span className="relative z-10 inline-flex items-center justify-center">
        {disabled ? (
          'Out of Stock'
        ) : added ? (
          <span key="ok" className="qty-pop">
            Added to Bag
          </span>
        ) : (
          'Add to Bag'
        )}
      </span>
    </button>
  );
}
