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

const PAIRED_IDS = ['gi11', 'pc02'] as const;

const BUYER_FAQS = [
  {
    q: 'Can this be sprayed directly onto installed SS 202, 304, or 316 railings?',
    a: 'Yes. Degrease and clean the installed metalwork thoroughly, then spray even overlapping coats on site with no dismantling or vacuum chamber removal.',
  },
  {
    q: 'Do you issue GST tax invoices for builders, hotels, and dealers?',
    a: 'Yes. Every retail kit and 5 Ltr bulk batch ships from our Kanpur facility with an HSN-coded GST invoice.',
  },
  {
    q: 'How should high-touch door handles or exterior rails be protected?',
    a: 'Seal cured antique finishes with Anti-Scratch Clear Lock Topcoat (GI11 / GI05) for extra wear and weather resistance.',
  },
  {
    q: 'How do I order 500 ml sample trials or custom 5 Ltr bulk shades?',
    a: `Select 500 ml or 5 Ltr above to send a pre-filled WhatsApp quote straight to our Kanpur desk, or call ${BRAND_CONFIG.phoneDisplay}.`,
  },
] as const;

export function AntiqueBelowFoldDetails() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [addedPairId, setAddedPairId] = useState<string | null>(null);

  const pairedProducts = PAIRED_IDS.map((id) => FLAGSHIP_PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );
  const otherRanges = FINISH_FAMILY_CARDS.filter((c) => c.slug !== 'antique-finishes');

  function handleAddPaired(productId: string, defaultSize: string) {
    addLine(makeCartVariantId(productId, defaultSize), 1);
    setAddedPairId(productId);
    window.setTimeout(() => setAddedPairId((curr) => (curr === productId ? null : curr)), 1600);
  }

  return (
    <div className="mt-14 space-y-12 border-t border-line pt-10">
      {/* 1. Verifiable Kanpur Manufacturer Proof Strip */}
      <section aria-label="Manufacturer guarantees">
        <div className="grid grid-cols-2 gap-4 border border-line bg-surface p-5 sm:grid-cols-4 sm:gap-6 sm:p-6">
          <div>
            <p className="font-display text-sm font-bold text-ink">Kanpur Plant Direct</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Formulated &amp; packed at Jarauli Phase 1, Kanpur Nagar.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-ink">48-Hr Dispatch</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Pan-India courier dispatch across retail &amp; trade batches.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-ink">100% GST Billing</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Proper HSN tax invoices for contractors, studios &amp; firms.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-ink">Engineer Support</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Direct shade &amp; prep advice at {BRAND_CONFIG.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Surface Application Specs + Expandable Buyer FAQ */}
      <section
        aria-label="Product specifications and frequently asked questions"
        className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14"
      >
        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
            Application &amp; Specs
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            How to Apply Steel Coat® Antique Series
          </h2>
          <div className="mt-4 space-y-3 border-t border-line pt-4">
            {APPLICATION_STEPS.map((step) => (
              <div
                key={step.num}
                className="grid grid-cols-[72px_1fr] gap-3 text-xs leading-relaxed"
              >
                <span className="font-semibold tracking-[0.06em] text-copper tabular-nums">
                  {step.num}
                </span>
                <div>
                  <strong className="font-semibold text-ink">{step.title}: </strong>
                  <span className="text-muted">{step.body}</span>
                </div>
              </div>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-muted">Compatible Metals</dt>
              <dd className="mt-0.5 font-semibold text-ink">SS 202, 304, 316 &amp; Brass</dd>
            </div>
            <div>
              <dt className="text-muted">Touch-Dry Time</dt>
              <dd className="mt-0.5 font-semibold text-ink tabular-nums">15 Minutes</dd>
            </div>
            <div>
              <dt className="text-muted">Origin</dt>
              <dd className="mt-0.5 font-semibold text-ink">Kanpur Nagar, UP</dd>
            </div>
          </dl>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
            Buyer Clarity
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Common Questions Before Ordering
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {BUYER_FAQS.map((item) => (
              <details key={item.q} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-ink sm:text-[13px]">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-sm text-muted transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 pr-4 text-xs leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Cross-Sell: Frequently Paired Clear Coat & Surface Care */}
      <section aria-label="Recommended companion products">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              Complete the System
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-ink">
              Recommended Protection &amp; Prep
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-xs font-semibold text-ink underline-offset-4 hover:text-copper hover:underline"
          >
            View All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pairedProducts.map((prod) => {
            const firstOpt = prod.sizes[0]!;
            const isAdded = addedPairId === prod.id;
            return (
              <div
                key={prod.id}
                className="flex items-center gap-4 border border-line bg-white p-3.5 sm:p-4"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-surface">
                  <StoreImage
                    src={prod.imageSrc}
                    alt={prod.imageAlt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold tracking-[0.08em] text-copper uppercase">
                    {prod.sku} · {firstOpt.label}
                  </p>
                  <h3 className="mt-0.5 truncate font-display text-sm font-bold text-ink">
                    {prod.title}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-muted">{prod.useLine}</p>
                  <p className="mt-1.5 text-sm font-bold text-ink tabular-nums">
                    {formatPaise(firstOpt.pricePaise)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddPaired(prod.id, firstOpt.label)}
                  className="btn-lux h-9.5 shrink-0 cursor-pointer rounded-[2px] border border-ink bg-white px-3.5 text-[11px] font-semibold tracking-[0.05em] text-ink uppercase hover:bg-navy-deep hover:text-white"
                >
                  {isAdded ? 'Added ✓' : '+ Add'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Explore Other Steel Coat Finish Families */}
      <section aria-label="Explore other finish ranges" className="pb-2">
        <h2 className="mb-4 font-display text-lg font-bold tracking-tight text-ink">
          Other Coating Ranges
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherRanges.map((range) => (
            <Link
              key={range.slug}
              href={`/collections/${range.slug}`}
              className="group flex items-center gap-3.5 border border-line bg-white p-3 transition-colors hover:border-ink"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-navy-deep">
                <StoreImage
                  src={range.imageSrc}
                  alt={range.imageAlt}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-bold text-ink">{range.title}</h3>
                <p className="mt-0.5 text-xs text-muted tabular-nums">
                  {range.shadeSummary} · From {formatPaise(range.startingPricePaise)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
