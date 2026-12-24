'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { ApplicationProcessIllustrations } from '@/components/store/ApplicationProcessIllustrations';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { FinishFaqDeskSection } from '@/components/store/FinishFaqDeskSection';
import { FinishReviewsSection } from '@/components/store/FinishReviewsSection';
import { MobileSectionAccordion } from '@/components/store/MobileSectionAccordion';
import { PaymentTrustBadges } from '@/components/store/PaymentTrustBadges';
import { useCartStore } from '@/features/cart/store';
import {
  FINISH_RANGE_CONFIGS,
  FLAGSHIP_PRODUCTS,
  makeCartVariantId,
  type FinishFamilyKind,
} from '@/features/catalog/showcase';

const COMPANION_BENEFITS: Record<string, string> = {
  gi11: 'Anti-scratch topcoat that locks handle & railing wear',
  pc02: 'Pre-clean & high-clarity polish for steel, chrome & wood',
  gi10: 'Two-bottle metallic twin system for accent metalwork',
};

const COMPANION_IDS = ['gi11', 'pc02', 'gi10'] as const;

const FAMILY_DESCRIPTIONS: Record<
  FinishFamilyKind,
  { headline: string; body: string; applications: string }
> = {
  glossy: {
    headline: 'Vacuum-Chamber PVD Clarity. Sprayed On Site.',
    body: 'A decorative polyurethane metallic coating formulated as a spray-gun alternative to vacuum PVD chambers. Bonds directly onto installed SS 202, 304, 316, brass, and aluminum with UV-resistant mirror clarity and 15-minute touch-dry speed — ideal for hotel lobbies, balustrades, elevator frames, signage, and exterior gates.',
    applications: 'Railings, lift jambs, hotel lobbies, entrance gates & signage',
  },
  matte: {
    headline: 'Refined Satin PVD Depth. Zero Dismantling.',
    body: 'A low-glare decorative polyurethane metallic system engineered to match brushed vacuum-PVD surfaces through smooth spray-gun application. Built for contemporary architectural interiors including door handles, partition grids, elevator panels, luxury furniture, and modular kitchen profiles.',
    applications: 'Door handles, partition grids, lift panels, furniture & trims',
  },
  antique: {
    headline: 'Heirloom Aged Patina. Built for Modern Metal.',
    body: 'Combines rubbed bronze, brass, and heirloom gold character with durable spray-applied polyurethane adhesion. Ideal for cabinet hardware, heritage doors, staircase balusters, boutique interiors, and decorative metalwork studios seeking consistent tone without slow factory plating.',
    applications: 'Cabinet hardware, heritage doors, balusters & boutique fixtures',
  },
};

export function FinishBelowFoldDetails({ family }: { readonly family: FinishFamilyKind }) {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [addedId, setAddedId] = useState<string | null>(null);
  const rangeConfig = FINISH_RANGE_CONFIGS[family];
  const copy = FAMILY_DESCRIPTIONS[family];

  const companionProducts = COMPANION_IDS.map((id) =>
    FLAGSHIP_PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const packSummary = rangeConfig.packOptions.map((pack) => pack.label).join(' · ');

  function handleAdd(productId: string, sizeLabel: string) {
    addLine(makeCartVariantId(productId, sizeLabel), 1);
    setAddedId(productId);
    window.setTimeout(() => setAddedId((prev) => (prev === productId ? null : prev)), 1800);
  }

  return (
    <div className="w-full overflow-x-clip">
      {/* Calm Editorial Product Description & Origin Ledger (accordion on mobile) */}
      <MobileSectionAccordion
        title="Product Description & Origin"
        summary={`India · ${copy.applications}`}
        className="border-t border-line md:border-t-0"
      >
        <section
          aria-label="Product description and origin details"
          className="border-b border-line bg-white py-8 sm:py-14 md:border-t md:border-b-0"
        >
          <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-7 px-4 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
                Product Description
              </p>
              <h2 className="mt-2 font-display text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[29px]">
                {copy.headline}
              </h2>
              <p className="mt-3 max-w-[58ch] text-[13.5px] leading-[1.65] text-muted sm:text-[14px]">
                {copy.body}
              </p>
              <p className="mt-3.5 text-[12px] leading-relaxed text-muted">
                Display currencies:{' '}
                <span className="font-medium text-ink">INR · USD · AED · EUR · GBP</span>. Online
                orders settle in INR; international proforma &amp; wire invoices via export desk.
              </p>
            </div>

            <dl className="divide-y divide-line border-t border-b border-line text-[12.5px] lg:self-start">
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">Country of Origin</dt>
                <dd className="text-right text-muted">India</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">Applications</dt>
                <dd className="text-right text-muted">{copy.applications}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">Pack Sizes</dt>
                <dd className="text-right text-muted tabular-nums">{packSummary}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">Compatible Metals</dt>
                <dd className="text-right text-muted">SS 202, 304, 316, brass &amp; alloy</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">Dispatch &amp; Billing</dt>
                <dd className="text-right text-muted">48-hr India · HSN GST invoice</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3">
                <dt className="shrink-0 font-semibold text-ink">International Export</dt>
                <dd className="text-right text-muted">Export quote · TDS / MSDS on request</dd>
              </div>
            </dl>
          </div>
        </section>
      </MobileSectionAccordion>

      {/* Single Calm Credibility & Accepted Payments Strip (always visible below Description) */}
      <section
        aria-label="Manufacturer verification"
        className="border-b border-line bg-surface md:border-y"
      >
        <div className="mx-auto flex max-w-[1260px] flex-col gap-3.5 px-4 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-muted">
            <span className="font-semibold text-ink">Made in India</span>
            <span aria-hidden="true">·</span>
            <span>Factory-Direct from Kanpur</span>
            <span aria-hidden="true">·</span>
            <span>256-bit SSL Checkout</span>
          </div>
          <PaymentTrustBadges variant="light" />
        </div>
      </section>

      <MobileSectionAccordion
        title="How to Apply (3 Steps)"
        summary="Continuous on-site spray · 15-min touch-dry"
      >
        <ApplicationProcessIllustrations />
      </MobileSectionAccordion>

      <MobileSectionAccordion
        title="Customer Reviews (4.9 ★)"
        summary="Pilot site benchmarks & finish photos"
      >
        <FinishReviewsSection family={family} />
      </MobileSectionAccordion>

      {/* Editorial 1:1 Product Cards matching FlagshipProductsSection */}
      <section
        aria-label="Recommended companion products"
        className="border-b border-line bg-white py-11 sm:py-14"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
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

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-7">
            {companionProducts.map((prod) => {
              const firstOpt = prod.sizes[0]!;
              const isAdded = addedId === prod.id;
              const benefitText = COMPANION_BENEFITS[prod.id];
              return (
                <article
                  key={prod.id}
                  className="card-lux group flex w-[74vw] max-w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white hover:border-ink/25 sm:w-auto sm:max-w-none sm:shrink"
                >
                  <div className="relative aspect-square overflow-hidden border-b border-line bg-[#EFECE6]">
                    <span className="absolute right-3 bottom-2.5 z-[2] border border-[#D4D0C7] bg-white/95 px-1.5 py-0.5 text-[9.5px] font-medium text-ink tabular-nums">
                      {prod.sku}
                    </span>
                    <StoreImage
                      src={prod.imageSrc}
                      alt={prod.imageAlt}
                      fill
                      sizes="(max-width: 640px) 74vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="flex-1 px-4 pt-3.5 pb-3.5 sm:px-5 sm:pt-4 sm:pb-4">
                    <p className="text-[10.5px] font-semibold tracking-[0.08em] text-copper uppercase">
                      {prod.categoryLabel} · {firstOpt.label}
                    </p>
                    <h3 className="mt-1 font-display text-[16px] leading-snug font-bold text-ink">
                      {prod.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      {benefitText ?? prod.useLine}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3 sm:px-5">
                    <div className="min-w-0">
                      <strong className="block text-[16px] leading-tight font-semibold text-ink tabular-nums">
                        {formatPaise(firstOpt.pricePaise)}
                      </strong>
                      <span className="block truncate text-[10px] text-muted">
                        {firstOpt.label} · GST incl.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAdd(prod.id, firstOpt.label)}
                      className={`btn-primary-lux min-h-[38px] min-w-[108px] shrink-0 cursor-pointer rounded-[2px] px-4 py-2 text-[11px] font-semibold tracking-[0.05em] whitespace-nowrap uppercase ${
                        isAdded ? 'is-added' : ''
                      }`}
                    >
                      <span className="relative z-10 inline-flex items-center justify-center">
                        {isAdded ? (
                          <span key="ok" className="qty-pop">
                            Added
                          </span>
                        ) : (
                          <span>Add to Bag</span>
                        )}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <MobileSectionAccordion
        title="FAQ & Plant Desk"
        summary="GST invoices, SS grades & 5 Ltr bulk quotes"
      >
        <FinishFaqDeskSection family={family} />
      </MobileSectionAccordion>
    </div>
  );
}
