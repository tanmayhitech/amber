'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { BRAND_CONFIG } from '@/config/brand';
import { useCartStore } from '@/features/cart/store';
import {
  APPLICATION_STEPS,
  FINISH_FAMILY_CARDS,
  FLAGSHIP_PRODUCTS,
  makeCartVariantId,
} from '@/features/catalog/showcase';

const COMPANION_IDS = ['gi11', 'pc02', 'gi10'] as const;

const TECHNICAL_SPECS = [
  { label: 'Compatible Metals', value: 'SS 202, 304, 316 & Brass' },
  { label: 'Touch-Dry Time', value: '15 Minutes On-Site' },
  { label: 'Protective Clear', value: 'Clear Lock (GI11 / GI05)' },
  { label: 'Dispatch Origin', value: 'Jarauli Phase 1, Kanpur' },
] as const;

const BUYER_FAQS = [
  {
    q: 'Can this be sprayed onto installed SS 202, 304, or 316 railings?',
    a: 'Yes. Degrease and clean installed stainless steel thoroughly, then apply even overlapping passes on site with zero dismantling.',
  },
  {
    q: 'Do you issue GST tax invoices for builders, hotels, and dealers?',
    a: 'Yes. Every retail kit and 5 Ltr commercial batch ships directly from our Kanpur plant with an HSN-coded GST tax invoice.',
  },
  {
    q: 'How should high-touch handles or exterior railings be sealed?',
    a: 'Finish cured surfaces with Anti-Scratch Clear Lock Topcoat (GI11 / GI05) for extra wear and moisture resistance.',
  },
  {
    q: 'How do I order 500 ml trials or 5 Ltr bulk drums?',
    a: `Select 500 ml or 5 Ltr above to send a pre-filled WhatsApp quote straight to our Kanpur desk, or call ${BRAND_CONFIG.phoneDisplay}.`,
  },
] as const;

export function AntiqueBelowFoldDetails() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const companionProducts = COMPANION_IDS.map((id) =>
    FLAGSHIP_PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherRanges = FINISH_FAMILY_CARDS.filter((c) => c.slug !== 'antique-finishes');

  function handleAdd(productId: string, sizeLabel: string) {
    addLine(makeCartVariantId(productId, sizeLabel), 1);
    setAddedId(productId);
    window.setTimeout(() => setAddedId((prev) => (prev === productId ? null : prev)), 1800);
  }

  return (
    <div className="w-full">
      {/* 1. Quiet Alabaster Spec Strip */}
      <section aria-label="Manufacturer verification" className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-x-5 gap-y-2.5 px-4 py-3 text-[11.5px] leading-snug text-muted sm:px-8 sm:text-[12.5px] lg:flex lg:min-h-[50px] lg:items-center lg:justify-between">
          <span>
            <strong className="block font-display font-bold text-ink sm:inline">
              Kanpur Plant Direct
            </strong>{' '}
            Jarauli Phase 1
          </span>
          <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
          <span>
            <strong className="block font-display font-bold text-ink sm:inline">
              15-Min Touch-Dry
            </strong>{' '}
            Zero dismantling
          </span>
          <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
          <span>
            <strong className="block font-display font-bold text-ink sm:inline">
              48-Hr Dispatch
            </strong>{' '}
            Pan-India courier
          </span>
          <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
          <span>
            <strong className="block font-display font-bold text-ink sm:inline">
              100% GST Billing
            </strong>{' '}
            HSN tax invoices
          </span>
        </div>
      </section>

      {/* 2. Unified Light-Surface Application Steps + Technical FAQ (Compact, Zero Bloat) */}
      <section
        aria-label="Application overview"
        className="border-b border-line bg-white py-10 sm:py-12"
      >
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean 3-Pass Application & Substrate Specs */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              On-Site Application
            </p>
            <h2 className="mt-1 font-display text-[22px] leading-tight font-bold tracking-tight text-ink sm:text-[24px]">
              How to Apply Steel Coat® Antique
            </h2>

            <div className="mt-5 divide-y divide-line border-y border-line">
              {APPLICATION_STEPS.map((step, idx) => (
                <div key={step.num} className="grid grid-cols-[28px_1fr] gap-3 py-3.5">
                  <span className="font-display text-sm font-bold text-copper tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-ink">{step.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {TECHNICAL_SPECS.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[10.5px] font-semibold tracking-[0.06em] text-muted uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Uncrowded Buyer Questions */}
          <div aria-label="Buyer questions" className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
                  Technical Clarity
                </p>
                <h2 className="mt-1 font-display text-[22px] leading-tight font-bold tracking-tight text-ink sm:text-[24px]">
                  Frequently Asked Questions
                </h2>
              </div>
              <a
                href={`tel:${BRAND_CONFIG.phoneE164}`}
                className="text-xs font-semibold text-muted underline-offset-4 hover:text-ink hover:underline tabular-nums"
              >
                Plant Desk: {BRAND_CONFIG.phoneDisplay}
              </a>
            </div>

            <div className="mt-5 divide-y divide-line border-y border-line">
              {BUYER_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-[13.5px] font-semibold text-ink sm:text-sm">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-base leading-none text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-45 text-ink' : ''
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {isOpen ? (
                      <p className="pb-4 pr-6 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Studio Topcoats & Cross-Range Directory (Alabaster #F6F5F2) */}
      <section aria-label="Recommended companion products" className="bg-surface py-10 sm:py-12">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
                Complete the System
              </p>
              <h2 className="mt-1 font-display text-[22px] leading-tight font-bold tracking-tight text-ink sm:text-[24px]">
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {companionProducts.map((prod) => {
              const firstOpt = prod.sizes[0]!;
              const isAdded = addedId === prod.id;
              return (
                <article
                  key={prod.id}
                  className="card-lux group flex flex-col overflow-hidden rounded-[3px] border border-line bg-white"
                >
                  <div className="relative aspect-square overflow-hidden border-b border-line bg-[#EFECE6]">
                    <StoreImage
                      src={prod.imageSrc}
                      alt={prod.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4.5">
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
                      className={`btn-lux mt-4 h-9.5 w-full cursor-pointer rounded-[2px] border text-[11px] font-semibold tracking-[0.06em] uppercase ${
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

          {/* Sleek One-Row Range Switcher (Zero 340px Duplication) */}
          <div
            aria-label="Explore other finish ranges"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD8D0] pt-6 text-xs"
          >
            <span className="font-semibold tracking-[0.08em] text-muted uppercase">
              More Steel Coat® Finish Families
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {otherRanges.map((range) => (
                <Link
                  key={range.slug}
                  href={`/collections/${range.slug}`}
                  className="btn-lux inline-flex items-center gap-2 rounded-[2px] border border-[#D4D0C7] bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink hover:bg-navy-deep hover:text-white"
                >
                  <span>{range.title}</span>
                  <span className="text-[11px] font-normal opacity-75">
                    ({range.shadeSummary}) →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
