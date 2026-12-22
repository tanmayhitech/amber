'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Factory, Headset, Paintbrush, Shield, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { StoreImage } from '@/components/media/StoreImage';
import { AntiqueReviewsPreview } from '@/components/store/AntiqueReviewsPreview';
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

const STEP_ICONS = [Sparkles, Paintbrush, Shield] as const;

const BUYER_FAQS = [
  {
    q: 'Can this be sprayed directly onto installed SS 202, 304, or 316 railings?',
    a: 'Yes. Clean and degrease existing stainless steel, then spray smooth passes directly on site with no dismantling.',
  },
  {
    q: 'Do you issue GST tax invoices for builders, hotels, and dealers?',
    a: 'Yes. Every retail kit and 5 Ltr bulk batch ships from Kanpur Nagar with a proper HSN-coded GST tax invoice.',
  },
  {
    q: 'How should high-touch door handles or exterior rails be protected?',
    a: 'Finish cured surfaces with Anti-Scratch Clear Lock Topcoat (GI11 / GI05) for extra wear resistance.',
  },
  {
    q: 'How do I order 500 ml sample trials or 5 Ltr commercial drums?',
    a: `Select 500 ml or 5 Ltr above to message our Kanpur desk on WhatsApp, or call ${BRAND_CONFIG.phoneDisplay}.`,
  },
] as const;

export function AntiqueBelowFoldDetails() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [addedId, setAddedId] = useState<string | null>(null);

  const companionProducts = COMPANION_IDS.map((id) =>
    FLAGSHIP_PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherRanges = FINISH_FAMILY_CARDS.filter((c) => c.slug !== 'antique-finishes');

  function handleAdd(productId: string, sizeLabel: string) {
    addLine(makeCartVariantId(productId, sizeLabel), 1);
    setAddedId(productId);
    window.setTimeout(() => setAddedId((curr) => (curr === productId ? null : curr)), 1600);
  }

  return (
    <div className="mt-14 space-y-16 border-t border-line pt-12 pb-6">
      {/* 1. Immediate Manufacturer Verification Strip */}
      <section aria-label="Manufacturer verification">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-8">
          <div className="flex flex-col items-start">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF3F8] text-[#1C3B57]">
              <Factory className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">Kanpur Plant Direct</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Made at Jarauli Phase 1, Kanpur Nagar.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5EE] text-[#1F5E3B]">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">48-Hr Dispatch</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Reliable pan-India courier shipping.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF2E4] text-[#826128]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">100% GST Billing</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Statutory HSN tax invoices every order.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF4FA] text-[#1E4F7A]">
              <Headset className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-sm font-bold text-ink">Direct Plant Support</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted tabular-nums">
              Engineer help at {BRAND_CONFIG.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Connected 3-Step Visual Application Process */}
      <section aria-label="Application overview" className="border-t border-line pt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              On-Site Process
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
              Apply in Three Clean Steps
            </h2>
          </div>
          <p className="text-xs text-muted">
            Touch-dry in 15 minutes · SS 202, 304, 316 &amp; brass
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {APPLICATION_STEPS.map((step, idx) => {
            const StepIcon = STEP_ICONS[idx] ?? Shield;
            const hasNext = idx < APPLICATION_STEPS.length - 1;
            return (
              <div key={step.num} className="flex flex-col items-start">
                <div className="flex w-full items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-deep text-copper-soft shadow-sm">
                    <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="shrink-0 text-xs font-bold tracking-[0.08em] text-copper uppercase tabular-nums">
                    0{idx + 1}
                  </span>
                  {hasNext ? (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-line md:block md:-mr-5"
                    />
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{step.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Customer Reviews Elevated High Above Cross-Sell & FAQs */}
      <AntiqueReviewsPreview />

      {/* 4. Companion System Cards */}
      <section aria-label="Recommended companion products" className="border-t border-line pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              Complete the System
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
              Recommended Protection &amp; Finishes
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-xs font-semibold text-ink underline-offset-4 hover:text-copper hover:underline"
          >
            View All Formulations →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {companionProducts.map((prod) => {
            const firstOpt = prod.sizes[0]!;
            const isAdded = addedId === prod.id;
            return (
              <article
                key={prod.id}
                className="card-lux group flex flex-col overflow-hidden rounded-[3px] border border-line bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <StoreImage
                    src={prod.imageSrc}
                    alt={prod.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10.5px] font-semibold tracking-[0.08em] text-copper uppercase">
                    {prod.sku} · {firstOpt.label}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-ink">{prod.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{prod.useLine}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                    <strong className="font-display text-lg font-bold text-ink tabular-nums">
                      {formatPaise(firstOpt.pricePaise)}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleAdd(prod.id, firstOpt.label)}
                      className="btn-lux h-9.5 cursor-pointer rounded-[2px] bg-navy-deep px-4 text-[11px] font-semibold tracking-[0.06em] text-white uppercase hover:bg-copper"
                    >
                      {isAdded ? 'Added ✓' : 'Add to Bag'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Uncrowded FAQ Section */}
      <section aria-label="Buyer questions" className="border-t border-line pt-12">
        <div className="mx-auto max-w-[820px]">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {BUYER_FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base text-muted transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 pr-6 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Explore Other Finishes */}
      <section aria-label="Explore other finish ranges" className="border-t border-line pt-12">
        <div className="mb-6">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
            More Steel Coat® Ranges
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
            Explore Other Finishes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {otherRanges.map((range) => (
            <Link
              key={range.slug}
              href={`/collections/${range.slug}`}
              className="card-lux group flex flex-col overflow-hidden rounded-[3px] border border-line bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
                <StoreImage
                  src={range.imageSrc}
                  alt={range.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  objectPosition={range.slug === 'pvd-glossy' ? '50% 15%' : '50% 45%'}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-ink">{range.title}</h3>
                <p className="mt-1 text-xs text-muted tabular-nums">
                  {range.shadeSummary} · From {formatPaise(range.startingPricePaise)}
                </p>
                <span className="mt-4 inline-flex items-center text-xs font-semibold tracking-[0.05em] text-copper uppercase group-hover:text-ink">
                  Explore Shades →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
