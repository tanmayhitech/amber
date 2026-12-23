'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Star } from 'lucide-react';
import { StoreImage } from '@/components/media/StoreImage';
import { RATING_BARS, REVIEWS_BY_FAMILY } from '@/features/catalog/finish-reviews-data';
import {
  FINISH_RANGE_CONFIGS,
  buildShadeOrbBackground,
  type FinishFamilyKind,
} from '@/features/catalog/showcase';

export function FinishReviewsSection({ family }: { readonly family: FinishFamilyKind }) {
  const [helpfulIds, setHelpfulIds] = useState<readonly string[]>([]);
  const rangeConfig = FINISH_RANGE_CONFIGS[family];
  const entries = REVIEWS_BY_FAMILY[family];

  function toggleHelpful(id: string) {
    setHelpfulIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <section
      aria-label="Customer reviews preview"
      className="border-b border-line bg-surface py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
                Field Feedback &amp; Installations
              </p>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-muted ring-1 ring-black/8">
                Illustrative Layout · Live Verified Sync at Launch
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-[26px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
              Customer Reviews
            </h2>
          </div>

          <Link
            href="/contact"
            className="btn-lux inline-flex h-9.5 items-center rounded-[2px] border border-ink bg-white px-4 text-xs font-semibold text-ink hover:bg-navy-deep hover:text-white"
          >
            Submit Site Feedback →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.82fr_2.18fr] lg:gap-6">
          <aside className="flex flex-row items-center justify-between gap-4 rounded-[4px] border border-line bg-white px-5 py-4 lg:flex-col lg:items-stretch lg:justify-between lg:p-6">
            <div>
              <div className="flex items-end gap-3">
                <span className="font-display text-4xl leading-none font-bold tracking-tight text-ink tabular-nums lg:text-5xl">
                  4.9
                </span>
                <div className="pb-0.5 lg:pb-1">
                  <div className="flex items-center gap-0.5 text-brass" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current lg:h-4 lg:w-4" />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-muted">Pilot Site Benchmarks</p>
                </div>
              </div>

              <div className="mt-5 hidden space-y-2 lg:block">
                {RATING_BARS.map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-2.5 text-xs">
                    <span className="w-7 font-medium text-ink tabular-nums">{bar.stars}★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                      <div
                        className="h-full rounded-full bg-brass"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[11px] text-muted tabular-nums">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden space-y-2 border-t border-line pt-4 text-xs text-muted lg:block">
              <p className="flex items-center gap-2 font-medium text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                Zero dismantling required on site
              </p>
              <p className="flex items-center gap-2 font-medium text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                HSN GST invoice per Kanpur shipment
              </p>
            </div>
            <span className="text-[11px] font-medium text-muted lg:hidden">Swipe reviews →</span>
          </aside>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {entries.map((item) => {
              const shade =
                rangeConfig.shades.find((s) => s.code === item.shadeCode) ?? rangeConfig.shades[0]!;
              const isHelpful = helpfulIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex min-w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white shadow-[0_2px_10px_rgba(14,14,16,0.03)] sm:min-w-[320px] md:min-w-0"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy-deep">
                    <StoreImage
                      src={item.photoSrc}
                      alt={item.photoAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 26vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-sm backdrop-blur-xs">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full ring-1 ring-black/15"
                        style={{ background: buildShadeOrbBackground(shade, family) }}
                      />
                      {shade.code} · {shade.name}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-brass" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-[10.5px] font-medium text-muted">{item.tag}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.body}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-[10.5px] font-bold text-ink"
                        >
                          {item.initials}
                        </span>
                        <div className="min-w-0 text-[11px] leading-tight">
                          <p className="truncate font-semibold text-ink">{item.reviewer}</p>
                          <p className="truncate text-muted">{item.role}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleHelpful(item.id)}
                        className={`shrink-0 cursor-pointer rounded-[2px] border px-2.5 py-1 text-[10px] font-semibold transition-all duration-150 active:scale-[0.97] ${
                          isHelpful
                            ? 'border-ink bg-navy-deep text-white'
                            : 'border-line text-muted hover:border-ink hover:bg-surface hover:text-ink'
                        }`}
                      >
                        {isHelpful ? 'Helpful ✓' : 'Helpful'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
