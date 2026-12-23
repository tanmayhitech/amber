'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { ApplicationProcessIllustrations } from '@/components/store/ApplicationProcessIllustrations';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { FinishFaqDeskSection } from '@/components/store/FinishFaqDeskSection';
import { FinishReviewsSection } from '@/components/store/FinishReviewsSection';
import { useCartStore } from '@/features/cart/store';
import {
  FLAGSHIP_PRODUCTS,
  makeCartVariantId,
  type FinishFamilyKind,
} from '@/features/catalog/showcase';

const COMPANION_BENEFITS: Record<string, string> = {
  gi11: 'Locks handle wear',
  pc02: 'Pre-clean & mirror polish',
  gi10: '2-Bottle Metallic Twin',
};

const COMPANION_IDS = ['gi11', 'pc02', 'gi10'] as const;

const TRUST_ITEMS = [
  { title: 'Kanpur Plant Direct', detail: 'Jarauli Phase 1, UP' },
  { title: '15-Min Touch-Dry', detail: 'Zero dismantling' },
  { title: '48-Hr Dispatch', detail: 'Pan-India courier' },
  { title: '100% GST Billing', detail: 'HSN tax invoices' },
] as const;

export function FinishBelowFoldDetails({ family }: { readonly family: FinishFamilyKind }) {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [addedId, setAddedId] = useState<string | null>(null);

  const companionProducts = COMPANION_IDS.map((id) =>
    FLAGSHIP_PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  function handleAdd(productId: string, sizeLabel: string) {
    addLine(makeCartVariantId(productId, sizeLabel), 1);
    setAddedId(productId);
    window.setTimeout(() => setAddedId((prev) => (prev === productId ? null : prev)), 1800);
  }

  return (
    <div className="w-full">
      {/* Architectural Manufacturer Verification Bar */}
      <section aria-label="Manufacturer verification" className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 divide-y divide-line/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title} className="px-4 py-3.5 sm:px-6 sm:py-4">
              <p className="font-display text-xs font-bold tracking-tight text-ink">{item.title}</p>
              <p className="mt-0.5 text-[11px] text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <ApplicationProcessIllustrations />

      <FinishReviewsSection family={family} />

      <section
        aria-label="Recommended companion products"
        className="border-b border-line bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
                Complete the System
              </p>
              <h2 className="mt-1 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[30px]">
                Recommended Protection &amp; Prep
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="inline-flex min-h-[36px] items-center text-xs font-semibold text-ink underline-offset-4 transition-colors hover:text-copper hover:underline"
            >
              View All Formulations →
            </Link>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
            {companionProducts.map((prod) => {
              const firstOpt = prod.sizes[0]!;
              const isAdded = addedId === prod.id;
              const benefitText = COMPANION_BENEFITS[prod.id];
              return (
                <article
                  key={prod.id}
                  className="card-lux group flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white sm:w-auto sm:max-w-none sm:shrink"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-[#EFECE6]">
                    <StoreImage
                      src={prod.imageSrc}
                      alt={prod.imageAlt}
                      fill
                      sizes="(max-width: 640px) 76vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    {benefitText && (
                      <span className="absolute top-3 left-3 rounded-[2px] bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-xs backdrop-blur-xs">
                        {benefitText}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[10.5px] font-semibold tracking-[0.08em] text-copper uppercase">
                        {prod.sku} · {firstOpt.label}
                      </span>
                      <strong className="font-sans text-base font-semibold text-ink tabular-nums">
                        {formatPaise(firstOpt.pricePaise)}
                      </strong>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">{prod.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{prod.useLine}</p>
                    <button
                      type="button"
                      onClick={() => handleAdd(prod.id, firstOpt.label)}
                      className={`mt-4 h-11 w-full cursor-pointer rounded-[3px] border text-[11px] font-semibold tracking-[0.06em] uppercase transition-all duration-150 ${
                        isAdded
                          ? 'border-[#185637] bg-[#185637] text-white'
                          : 'border-ink/25 bg-white text-ink hover:-translate-y-px hover:border-navy-deep hover:bg-navy-deep hover:text-white hover:shadow-sm'
                      }`}
                    >
                      {isAdded ? 'Added ✓' : 'Add to Bag'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinishFaqDeskSection family={family} />
    </div>
  );
}
