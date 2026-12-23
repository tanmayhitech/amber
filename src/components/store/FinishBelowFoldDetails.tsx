'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Factory, FileCheck, Layers, Shield, Sparkles, Truck } from 'lucide-react';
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

const COMPANION_META = {
  gi11: { icon: Shield, benefit: 'Locks handle wear' },
  pc02: { icon: Sparkles, benefit: 'Pre-clean & mirror polish' },
  gi10: { icon: Layers, benefit: '2-Bottle Metallic Twin' },
} as const;

const COMPANION_IDS = ['gi11', 'pc02', 'gi10'] as const;

const TRUST_STRIP = [
  { icon: Factory, title: 'Kanpur Plant Direct', detail: 'Jarauli Phase 1' },
  { icon: Sparkles, title: '15-Min Touch-Dry', detail: 'Zero dismantling' },
  { icon: Truck, title: '48-Hr Dispatch', detail: 'Pan-India courier' },
  { icon: FileCheck, title: '100% GST Billing', detail: 'HSN tax invoices' },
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
      <section aria-label="Manufacturer verification" className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-x-5 gap-y-3 px-4 py-3.5 text-xs sm:px-8 lg:flex lg:min-h-[56px] lg:items-center lg:justify-between">
          {TRUST_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                <span className="text-muted">
                  <strong className="font-display font-bold text-ink">{item.title}</strong>{' '}
                  <span className="hidden sm:inline">· {item.detail}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <ApplicationProcessIllustrations />

      <FinishReviewsSection family={family} />

      <section
        aria-label="Recommended companion products"
        className="border-b border-line bg-white py-12 sm:py-14"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
                Complete the System
              </p>
              <h2 className="mt-1 font-display text-[26px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
                Recommended Protection &amp; Prep
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="text-xs font-semibold text-ink underline-offset-4 hover:text-copper hover:underline"
            >
              View All Formulations →
            </Link>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
            {companionProducts.map((prod) => {
              const firstOpt = prod.sizes[0]!;
              const isAdded = addedId === prod.id;
              const meta = COMPANION_META[prod.id as keyof typeof COMPANION_META];
              const BenefitIcon = meta.icon;
              return (
                <article
                  key={prod.id}
                  className="card-lux group flex min-w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white sm:min-w-0"
                >
                  <div className="relative aspect-square overflow-hidden border-b border-line bg-[#EFECE6]">
                    <StoreImage
                      src={prod.imageSrc}
                      alt={prod.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-xs backdrop-blur-xs">
                      <BenefitIcon className="h-3 w-3 text-copper" aria-hidden="true" />
                      {meta.benefit}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[10.5px] font-semibold tracking-[0.08em] text-copper uppercase">
                        {prod.sku} · {firstOpt.label}
                      </span>
                      <strong className="font-display text-base font-bold text-ink tabular-nums">
                        {formatPaise(firstOpt.pricePaise)}
                      </strong>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">{prod.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{prod.useLine}</p>
                    <button
                      type="button"
                      onClick={() => handleAdd(prod.id, firstOpt.label)}
                      className={`btn-lux mt-4 h-10 w-full cursor-pointer rounded-[2px] border text-[11px] font-semibold tracking-[0.06em] uppercase ${
                        isAdded
                          ? 'border-navy-deep bg-navy-deep text-white'
                          : 'border-ink/20 bg-white text-ink hover:border-navy-deep hover:bg-navy-deep hover:text-white'
                      }`}
                    >
                      {isAdded ? 'Added to Bag ✓' : 'Add to Bag'}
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
