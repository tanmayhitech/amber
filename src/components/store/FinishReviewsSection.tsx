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
      className="border-b border-[#DFDBD2] bg-[#EFEBE3] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Field Feedback &amp; Installations
            </p>
            <h2 className="mt-1 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[30px]">
              Customer Reviews
            </h2>
          </div>

          <Link
            href="/contact"
            className="btn-lux inline-flex h-10 items-center rounded-[3px] border border-ink bg-white px-4 text-xs font-semibold text-ink hover:bg-navy-deep hover:text-white"
          >
            Submit Site Feedback →
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[0.78fr_2.22fr] lg:gap-6">
          <aside className="flex flex-row items-center justify-between gap-4 rounded-[4px] border border-line bg-white px-5 py-4 lg:flex-col lg:items-stretch lg:gap-5 lg:p-5">
            <div>
              <div className="flex items-end gap-3">
                <span className="font-display text-4xl leading-none font-bold tracking-tight text-ink tabular-nums lg:text-[42px]">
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

              <div className="mt-4 hidden space-y-2 lg:block">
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

            <div className="hidden space-y-2 border-t border-line pt-3.5 text-xs text-muted lg:block">
              <p className="flex items-center gap-2 font-medium text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                Zero dismantling on site
              </p>
              <p className="flex items-center gap-2 font-medium text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                HSN GST invoice per shipment
              </p>
            </div>
            <span className="text-[11px] font-medium text-muted lg:hidden">Swipe →</span>
          </aside>

          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {entries.map((item) => {
              const shade =
                rangeConfig.shades.find((s) => s.code === item.shadeCode) ?? rangeConfig.shades[0]!;
              const isHelpful = helpfulIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white shadow-[0_2px_10px_rgba(14,14,16,0.03)] transition-shadow hover:shadow-[0_10px_24px_rgba(14,14,16,0.06)] md:w-auto md:max-w-none md:shrink"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep">
                    <StoreImage
                      src={item.photoSrc}
                      alt={item.photoAlt}
                      fill
                      sizes="(max-width: 768px) 82vw, 26vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4.5 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-brass" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-muted">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full ring-1 ring-black/15"
                            style={{ background: buildShadeOrbBackground(shade, family) }}
                          />
                          {shade.code} · {shade.name}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-[14.5px] leading-snug font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{item.body}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <div className="min-w-0 text-[11px] leading-snug">
                        <p className="truncate font-semibold text-ink">{item.reviewer}</p>
                        <p className="truncate text-muted">{item.role.split(' · ').slice(-1)[0]}</p>
                      </div>

                      <button
                        type="button"
                        aria-pressed={isHelpful}
                        onClick={() => toggleHelpful(item.id)}
                        className={`inline-flex min-h-[34px] min-w-[66px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border px-2.5 text-[10.5px] font-semibold transition-all duration-150 active:scale-[0.97] ${
                          isHelpful
                            ? 'border-ink bg-navy-deep text-white'
                            : 'border-line text-muted hover:border-ink hover:bg-surface hover:text-ink'
                        }`}
                      >
                        {isHelpful ? 'Noted' : 'Helpful'}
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
