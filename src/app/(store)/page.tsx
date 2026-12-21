import Link from 'next/link';
import { HeroSwatchSelector } from '@/components/store/HeroSwatchSelector';
import { BRAND_CONFIG } from '@/config/brand';
import {
  COMPANION_CATEGORIES,
  FINISH_FAMILY_CARDS,
  PROOF_STRIP_FACTS,
  WHY_CHOOSE_ITEMS,
} from '@/features/catalog/showcase';
import { formatInrFromPaise } from '@/lib/format/money';

export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      {/* Section 1 — Locked Hero C1 + S1 white pill swatch selector */}
      <HeroSwatchSelector />

      {/* Section 2 — Slim 4-Fact Manufacturer Proof Strip */}
      <section aria-label="Manufacturer credentials" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 divide-y divide-line lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {PROOF_STRIP_FACTS.map((fact) => (
            <div key={fact.title} className="px-5 py-6 sm:px-8">
              <p className="font-display text-[22px] font-bold tracking-tight text-navy tabular-nums">
                {fact.metric}
              </p>
              <p className="mt-1 text-[13px] font-semibold text-ink">{fact.title}</p>
              <p className="mt-0.5 text-[12px] text-muted">{fact.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3 — 4 Dark-Base 3:4 Architectural Finish Posters */}
      <section className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] text-ink sm:text-[38px]">
              Explore Our Finish Ranges
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              Four architectural coating families — manufactured direct in Kanpur.
            </p>
          </div>
          <Link
            href="/collections/all"
            className="text-[13px] font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            View all products →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FINISH_FAMILY_CARDS.map((card) => (
            <article
              key={card.slug}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden bg-[#0b1016] text-white"
              style={{ backgroundImage: card.gradientStyle }}
            >
              {/* Crisp bottom scrim guaranteeing >= 7:1 text legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1016]/95 via-[#0b1016]/35 to-transparent"
              />
              <div className="relative p-6">
                <h3 className="font-display text-[24px] font-bold tracking-[-0.01em] text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[13px] text-white/80 tabular-nums">
                  {card.shadeSummary} · From {formatInrFromPaise(card.startingPricePaise)}
                </p>
                <Link
                  href={`/collections/${card.slug}`}
                  className="mt-5 inline-flex h-10 items-center bg-white px-5 text-[11px] font-bold tracking-[0.1em] text-ink uppercase transition-colors hover:bg-copper hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  View Shades →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-line pt-6 text-[13px] text-muted">
          Also available:{' '}
          {COMPANION_CATEGORIES.map((item, idx) => (
            <span key={item.slug}>
              {idx > 0 && ' · '}
              <Link
                href={`/collections/${item.slug}`}
                className="font-semibold text-navy underline-offset-4 hover:text-copper hover:underline"
              >
                {item.title} (from {formatInrFromPaise(item.startingPricePaise)})
              </Link>
            </span>
          ))}{' '}
          →
        </p>
      </section>

      {/* Section 4 — Why Fabricators & Architects Choose Gatimaan */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[32px] font-light tracking-[-0.02em] text-ink sm:text-[38px]">
              Why Fabricators &amp; Architects <span className="font-bold">Choose Gatimaan</span>
            </h2>
            <p className="mt-3 text-[15px] text-muted">
              Straight from the plant that formulates it — no middlemen, no chamber delays, no
              guesswork.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.num} className="border-t-2 border-navy pt-5">
                <p className="text-[11px] font-bold tracking-[0.08em] text-copper tabular-nums">
                  {item.num}
                </p>
                <h3 className="mt-2 font-display text-[17px] font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border border-line bg-white px-6 py-4 text-[13px] sm:flex-row sm:items-center">
            <p className="text-ink">
              <span className="font-semibold">Plant Address:</span> {BRAND_CONFIG.address.line1},{' '}
              {BRAND_CONFIG.address.line2}, {BRAND_CONFIG.address.city},{' '}
              {BRAND_CONFIG.address.state} — {BRAND_CONFIG.address.pincode}
            </p>
            <p className="shrink-0 font-medium text-navy tabular-nums">
              {BRAND_CONFIG.supportEmail} · {BRAND_CONFIG.phoneDisplay}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
