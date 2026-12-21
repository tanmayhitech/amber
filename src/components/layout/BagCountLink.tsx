'use client';

import Link from 'next/link';
import { useCartStore } from '@/features/cart/store';

export function BagCountLink() {
  const totalQty = useCartStore((s) => s.lines.reduce((sum, l) => sum + l.quantity, 0));

  return (
    <Link
      href="/cart"
      className="inline-flex h-9 items-center border border-[#C6D0DC] px-3.5 text-[11.5px] font-semibold tracking-[0.055em] text-ink uppercase transition-colors hover:border-navy hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy tabular-nums"
    >
      Bag ({totalQty})
    </Link>
  );
}
