'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { Reveal } from '@/components/motion/Reveal';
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
  gi11: 'Locks handle & railing wear',
  pc02: 'Pre-clean & mirror polish',
  gi10: '2-bottle metallic twin system',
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
      {/* Warm Architectural Ivory — Product Description & Origin Ledger */}
      <section
        aria-label="Product description and origin details"
        className="border-t border-line bg-[#F8F6F1] py-10 sm:py-16 lg:py-20"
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
              <dd className="inline-flex items-center justify-end gap-2 text-right font-medium text-ink">
                <svg
                  viewBox="0 0 21 15"
                  width="18"
                  height="13"
                  role="img"
                  aria-label="India flag"
                  className="shrink-0 rounded-[2px] ring-1 ring-black/12"
                >
                  <rect width="21" height="5" y="0" fill="#FF9933" />
                  <rect width="21" height="5" y="5" fill="#FFFFFF" />
                  <rect width="21" height="5" y="10" fill="#138808" />
                  <circle
                    cx="10.5"
                    cy="7.5"
                    r="1.8"
                    fill="none"
                    stroke="#000080"
                    strokeWidth="0.6"
                  />
                  <circle cx="10.5" cy="7.5" r="0.55" fill="#000080" />
                </svg>
                <span>India</span>
              </dd>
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

      {/* Obsidian Contrast Trust & Accepted Payments Strip (echoes top bar & footer) */}
      <section
        aria-label="Manufacturer verification"
        className="border-y border-[#1F1F23] bg-[#121215]"
      >
        <Reveal className="mx-auto flex max-w-[1260px] flex-col gap-3.5 px-4 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#C9C6BE] sm:justify-start sm:gap-x-4 sm:text-[11.5px]">
            <li className="font-semibold whitespace-nowrap text-white">Made in India</li>
            <li className="text-white/25" aria-hidden="true">
              ·
            </li>
            <li className="whitespace-nowrap">Kanpur Direct</li>
            <li className="text-white/25" aria-hidden="true">
              ·
            </li>
            <li className="whitespace-nowrap">256-bit SSL</li>
          </ul>
          <PaymentTrustBadges variant="dark" className="w-full lg:w-auto" />
        </Reveal>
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

      {/* Cool Brushed-Steel Mist — 1:1 Editorial Product Cards matching FlagshipProductsSection */}
      <section
        aria-label="Recommended companion products"
        className="border-b border-[#DFE3E8] bg-[#F4F6F8] py-10 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
          <Reveal className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-copper uppercase">
                Complete the System
              </p>
              <h2 className="mt-1 font-display text-[22px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
                Recommended Protection &amp; Prep
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="hidden min-h-[36px] items-center text-xs font-semibold text-ink underline-offset-4 transition-colors hover:text-copper hover:underline sm:inline-flex"
            >
              View All Formulations →
            </Link>
          </Reveal>

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-8">
            {companionProducts.map((prod, idx) => {
              const firstOpt = prod.sizes[0]!;
              const isAdded = addedId === prod.id;
              const benefitText = COMPANION_BENEFITS[prod.id];
              return (
                <Reveal
                  key={prod.id}
                  delayMs={idx * 70}
                  className="reveal-mobile-visible w-[64vw] max-w-[234px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
                >
                  <article className="card-lux group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-white hover:-translate-y-0.5 hover:border-ink/25">
                    <div className="relative aspect-square overflow-hidden border-b border-line bg-[#EFECE6]">
                      <span className="absolute right-2.5 bottom-2 z-[2] border border-[#D4D0C7] bg-white/95 px-1.5 py-0.5 text-[10px] font-medium text-ink tabular-nums sm:right-3 sm:bottom-2.5 sm:text-[10.5px]">
                        {prod.sku}
                      </span>
                      <StoreImage
                        src={prod.imageSrc}
                        alt={prod.imageAlt}
                        fill
                        sizes="(max-width: 640px) 64vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="flex-1 px-3 py-3 sm:px-5 sm:py-4">
                      <p className="truncate text-[10.5px] font-medium tracking-[0.07em] text-copper uppercase sm:text-[11px]">
                        {prod.categoryLabel}
                      </p>
                      <h3 className="mt-0.5 truncate font-display text-[14.5px] leading-snug font-bold text-ink sm:mt-1 sm:text-[16px]">
                        {prod.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[11.5px] leading-snug text-muted sm:mt-1 sm:text-[12px]">
                        {benefitText ?? prod.useLine}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-line bg-surface px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
                      <div className="min-w-0">
                        <strong className="block text-[14.5px] leading-tight font-semibold text-ink tabular-nums sm:text-[16.5px]">
                          {formatPaise(firstOpt.pricePaise)}
                        </strong>
                        <span className="block truncate text-[10.5px] text-muted sm:text-[11px]">
                          {firstOpt.label} · GST incl.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAdd(prod.id, firstOpt.label)}
                        className={`btn-primary-lux min-h-[38px] min-w-[90px] shrink-0 cursor-pointer rounded-[2px] px-3 py-2 text-[10.5px] font-semibold tracking-[0.05em] whitespace-nowrap uppercase sm:min-w-[108px] sm:px-4 sm:text-[11px] ${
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
                </Reveal>
              );
            })}
          </div>

          <div className="mt-5 text-center sm:hidden">
            <Link
              href="/collections/all"
              className="inline-flex min-h-[40px] items-center text-xs font-semibold text-ink underline-offset-4 hover:text-copper hover:underline"
            >
              View All Formulations →
            </Link>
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
