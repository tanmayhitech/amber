'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/features/cart/store';

const noopSubscribe = () => () => undefined;

export function BagCountLink() {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const totalQty = useCartStore((s) => s.lines.reduce((sum, l) => sum + l.quantity, 0));

  return (
    <Link
      href="/cart"
      className="inline-flex h-11 shrink-0 items-center border border-[#C6D0DC] px-3 text-[11.5px] font-semibold tracking-[0.055em] whitespace-nowrap text-ink uppercase transition-colors hover:border-navy hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:px-3.5 lg:h-9 tabular-nums"
    >
      Bag ({mounted ? totalQty : 0})
    </Link>
  );
}
