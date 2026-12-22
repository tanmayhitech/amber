import Link from 'next/link';
import { Star } from 'lucide-react';
import { ANTIQUE_SHADES, buildAntiqueOrbBackground } from '@/features/catalog/showcase';

const REVIEW_SLOTS = [
  {
    id: 'rev-1',
    initials: 'RS',
    author: 'Contractor Preview',
    city: 'Delhi NCR',
    projectTag: 'Staircase Railings',
    shadeCode: 'A02',
    quote:
      'Placeholder layout: feedback from SS 304 railing & lobby facade installations will populate here from verified orders.',
  },
  {
    id: 'rev-2',
    initials: 'AK',
    author: 'Studio Preview',
    city: 'Jaipur',
    projectTag: 'Door Hardware',
    shadeCode: 'A01',
    quote:
      'Placeholder layout: interior architects share door pull durability & site-spray finish notes directly after project completion.',
  },
  {
    id: 'rev-3',
    initials: 'MP',
    author: 'Trade Dealer Preview',
    city: 'Mumbai',
    projectTag: '5 Ltr Commercial',
    shadeCode: 'A07',
    quote:
      'Placeholder layout: B2B buyer feedback on Kanpur plant batch consistency, 48-hr shipping & GST invoicing syncs here.',
  },
] as const;

export function AntiqueReviewsPreview() {
  return (
    <section aria-label="Customer reviews preview" className="border-t border-line pt-12">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Customer Reviews
            </h2>
            <span className="rounded-full bg-surface px-3 py-1 text-[10.5px] font-semibold tracking-[0.06em] text-muted uppercase">
              Preview Layout · Live at Launch
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-2.5 text-xs text-muted">
            <div className="flex items-center gap-0.5 text-brass" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span>
              Verified buyer ratings &amp; project photos appear automatically after delivery
            </span>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex h-9.5 shrink-0 items-center rounded-[2px] border border-ink px-4 text-xs font-semibold text-ink transition-colors hover:bg-navy-deep hover:text-white"
        >
          Share Project Feedback →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {REVIEW_SLOTS.map((slot) => {
          const shade = ANTIQUE_SHADES.find((s) => s.code === slot.shadeCode) ?? ANTIQUE_SHADES[0]!;
          return (
            <article
              key={slot.id}
              className="flex flex-col justify-between rounded-[3px] border border-line bg-white p-6 shadow-[0_2px_12px_rgba(14,14,16,0.03)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-brass"
                    aria-label="5-star preview layout"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[10.5px] font-medium text-muted">{slot.projectTag}</span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-ink/85">{slot.quote}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-[11px] font-bold text-ink"
                  >
                    {slot.initials}
                  </span>
                  <div className="text-xs leading-tight">
                    <p className="font-semibold text-ink">{slot.author}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{slot.city}</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[10.5px] font-medium text-ink">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
                    style={{ background: buildAntiqueOrbBackground(shade) }}
                  />
                  <span>{shade.code}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
