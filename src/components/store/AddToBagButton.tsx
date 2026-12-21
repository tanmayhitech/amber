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
      className="inline-flex h-11 w-full items-center justify-center bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-copper disabled:cursor-not-allowed disabled:bg-line disabled:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      {disabled ? 'Out of Stock' : added ? 'Added to Bag ✓' : 'Add to Bag'}
    </button>
  );
}
