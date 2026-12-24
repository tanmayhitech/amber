'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, MessageCircle, PhoneCall } from 'lucide-react';
import { StoreImage } from '@/components/media/StoreImage';
import { BRAND_CONFIG } from '@/config/brand';
import {
  FINISH_FAMILY_CARDS,
  FINISH_RANGE_CONFIGS,
  type FinishFamilyKind,
} from '@/features/catalog/showcase';

function SupportDeskIllustrationSvg() {
  return (
    <svg viewBox="0 0 280 96" fill="none" aria-hidden="true" className="w-full max-w-[260px]">
      <rect
        x="4"
        y="18"
        width="58"
        height="62"
        rx="3"
        fill="#FAF8F4"
        stroke="#141416"
        strokeWidth="1.4"
      />
      <rect x="12" y="26" width="42" height="28" rx="2" fill="#D99B26" />
      <rect
        x="26"
        y="14"
        width="58"
        height="62"
        rx="3"
        fill="#FFFFFF"
        stroke="#141416"
        strokeWidth="1.4"
        transform="rotate(8 26 14)"
      />
      <rect
        x="34"
        y="22"
        width="42"
        height="28"
        rx="2"
        fill="#D6684C"
        transform="rotate(8 26 14)"
      />
      <rect
        x="50"
        y="14"
        width="58"
        height="62"
        rx="3"
        fill="#FFFFFF"
        stroke="#141416"
        strokeWidth="1.4"
        transform="rotate(16 50 14)"
      />
      <rect
        x="58"
        y="22"
        width="42"
        height="28"
        rx="2"
        fill="#177C5B"
        transform="rotate(16 50 14)"
      />
      <path d="M134 48 H186" stroke="#9E7B3A" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="216" cy="48" r="24" fill="#141416" />
      <path
        d="M208 42 C208 40.9 208.9 40 210 40 H213.5 L215.5 46 L213 48 C214.2 50.6 216.4 52.8 219 54 L221 51.5 L227 53.5 V57 C227 58.1 226.1 59 225 59 C215.6 59 208 51.4 208 42 Z"
        stroke="#DFC487"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="236" cy="28" r="5" fill="#9E7B3A" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function FinishFaqDeskSection({ family }: { readonly family: FinishFamilyKind }) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const rangeConfig = FINISH_RANGE_CONFIGS[family];
  const otherRanges = FINISH_FAMILY_CARDS.filter((c) => c.slug !== rangeConfig.slug);

  const buyerFaqs = [
    {
      q: `Can ${rangeConfig.breadcrumbTitle} be sprayed directly onto installed SS 202, 304, or 316 railings?`,
      a: 'Yes. Degrease and clean existing stainless steel thoroughly, then spray smooth overlapping coats right on site with zero dismantling or vacuum chamber removal.',
    },
    {
      q: 'Do you issue GST tax invoices for builders, hotels, and dealers?',
      a: 'Yes. Every retail 500 ml / 1 Ltr kit and 5 Ltr bulk drum ships straight from Jarauli Phase 1, Kanpur with a proper HSN-coded GST tax invoice.',
    },
    {
      q: 'How should high-touch door handles or outdoor rails be sealed?',
      a: 'Finish cured surfaces with Anti-Scratch Clear Lock Topcoat (GI11 / GI05) for extra corrosion, fingerprint, and weather durability.',
    },
    {
      q: 'Can I preview custom shades or order commercial 5 Ltr batches directly?',
      a: `Select any shade and pack above to add directly to bag or send a pre-filled WhatsApp brief to our Kanpur desk, or call ${BRAND_CONFIG.phoneDisplay}.`,
    },
  ] as const;

  const engineerWaHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    `Hi ${BRAND_CONFIG.name}, I need shade matching or spray guidance for ${rangeConfig.seriesBadge}.`,
  )}`;

  return (
    <section aria-label="Buyer questions" className="bg-[#F6F4EE] py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-12">
          <aside className="order-2 rounded-[4px] border border-line bg-white p-6 lg:order-1 lg:col-span-5 lg:self-start">
            <SupportDeskIllustrationSvg />
            <p className="mt-4 text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              Kanpur Plant Desk
            </p>
            <h2 className="mt-1 font-display text-[22px] leading-tight font-bold text-ink">
              Need Shade Match or Bulk Pricing?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Speak directly with our finishing unit at Jarauli Phase 1 before your site spray or 5
              Ltr commercial order.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={engineerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#1F5E3B] px-4 text-xs font-semibold text-white hover:bg-[#184B2E]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Plant Desk
              </a>
              <a
                href={`tel:${BRAND_CONFIG.phoneE164}`}
                className="btn-lux inline-flex h-11 items-center gap-2 rounded-[2px] border border-line px-4 text-xs font-semibold text-ink hover:border-ink tabular-nums"
              >
                <PhoneCall className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                {BRAND_CONFIG.phoneDisplay}
              </a>
            </div>
          </aside>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Technical Clarity
            </p>
            <h2 className="mt-1 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
              Frequently Asked Questions
            </h2>

            <div className="mt-5 space-y-2.5">
              {buyerFaqs.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-[3px] border border-line bg-white transition-all duration-150 hover:border-ink/40"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface/40"
                    >
                      <span className="text-[13.5px] font-semibold text-ink sm:text-sm">
                        {item.q}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-ink' : ''
                        }`}
                      />
                    </button>
                    <div data-open={isOpen} className="accordion-panel">
                      <div className="accordion-inner">
                        <p className="border-t border-line/70 px-5 pt-3.5 pb-4.5 text-xs leading-relaxed text-muted sm:text-[13.5px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          aria-label="Explore other finish ranges"
          className="mt-8 flex flex-col justify-between gap-3 border-t border-[#DCD8D0] pt-6 text-xs lg:flex-row lg:items-center"
        >
          <span className="font-semibold tracking-[0.08em] text-muted uppercase">
            More Steel Coat® Finish Families
          </span>
          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            {otherRanges.map((range) => (
              <Link
                key={range.slug}
                href={`/collections/${range.slug}`}
                className="btn-lux group inline-flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-[3px] border border-[#D4D0C7] bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink hover:bg-navy-deep hover:text-white sm:min-h-0 sm:w-auto sm:justify-start"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15">
                    <StoreImage
                      src={range.imageSrc}
                      alt=""
                      fill
                      sizes="24px"
                      className="object-cover"
                    />
                  </span>
                  <span>{range.title}</span>
                </span>
                <span className="text-[11px] font-normal opacity-75">({range.shadeSummary}) →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
