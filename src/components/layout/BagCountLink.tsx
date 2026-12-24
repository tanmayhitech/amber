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
      className="inline-flex h-9 shrink-0 items-center rounded-[2px] border border-black/14 px-2.5 text-[11px] font-semibold tracking-[0.055em] whitespace-nowrap text-ink uppercase transition-colors hover:border-ink hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-3.5 sm:text-[11.5px] tabular-nums"
    >
      Bag ({mounted ? totalQty : 0})
    </Link>
  );
}
