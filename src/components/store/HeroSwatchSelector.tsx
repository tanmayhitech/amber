'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { HeroCopyBlock } from '@/components/store/HeroCopyBlock';
import { HeroSwatchPill } from '@/components/store/HeroSwatchPill';
import { HERO_SWATCHES, type HeroShadeSwatch } from '@/features/catalog/showcase';

const AUTO_CYCLE_MS = 4500;
const MANUAL_PAUSE_MS = 9000;

type ShadeId = HeroShadeSwatch['id'];

const SHADE_ACCENTS: Readonly<
  Record<
    ShadeId,
    { readonly phraseColor: string; readonly shimmerHi: string; readonly ringColor: string }
  >
> = {
  gold: { phraseColor: '#E8D5A8', shimmerHi: '#FFFBEF', ringColor: '#9E7B3A' },
  rose: { phraseColor: '#F0CBC2', shimmerHi: '#FFF5F2', ringColor: '#B97268' },
  copper: { phraseColor: '#EFC09B', shimmerHi: '#FFF4E8', ringColor: '#A66334' },
  black: { phraseColor: '#E2E4E8', shimmerHi: '#FFFFFF', ringColor: '#2B2B30' },
};

const RING_COLORS: Readonly<Record<ShadeId, string>> = {
  gold: SHADE_ACCENTS.gold.ringColor,
  rose: SHADE_ACCENTS.rose.ringColor,
  copper: SHADE_ACCENTS.copper.ringColor,
  black: SHADE_ACCENTS.black.ringColor,
};

const MOBILE_RING_COLORS: Readonly<Record<ShadeId, string>> = {
  gold: SHADE_ACCENTS.gold.phraseColor,
  rose: SHADE_ACCENTS.rose.phraseColor,
  copper: SHADE_ACCENTS.copper.phraseColor,
  black: SHADE_ACCENTS.black.phraseColor,
};

interface HeroSlideState {
  readonly activeId: ShadeId;
  readonly prevId: ShadeId;
  readonly tick: number;
  readonly isManual: boolean;
}

/**
 * Obsidian & Brushed Champagne Hero:
 * - Mobile (< lg): Layout 1 Full-Bleed Poster with top-right smoked 4-bead pill,
 *   deeper Obsidian bottom scrim, monochrome white thumb CTA, and hairline metrics.
 * - Desktop (lg+): Side-by-side steel-to-finish showcase with feathered liquid-metal
 *   coating sweep and per-letter kinetic headline animation.
 */
export function HeroSwatchSelector() {
  const [slide, setSlide] = useState<HeroSlideState>({
    activeId: 'gold',
    prevId: 'gold',
    tick: 0,
    isManual: false,
  });
  const [isPaused, setIsPaused] = useState(false);

  const { activeId, prevId, tick, isManual } = slide;
  const active = HERO_SWATCHES.find((s) => s.id === activeId) ?? HERO_SWATCHES[0]!;
  const prev = HERO_SWATCHES.find((s) => s.id === prevId) ?? active;
  const accent = SHADE_ACCENTS[active.id];
  const prevAccent = SHADE_ACCENTS[prev.id];
  const cycleMs = isManual ? MANUAL_PAUSE_MS : AUTO_CYCLE_MS;
  const sweepParityClass = tick % 2 === 1 ? 'hero-coat-sweep-a' : 'hero-coat-sweep-b';
  const sheenParityClass = tick % 2 === 1 ? 'animate-hero-sheen-a' : 'animate-hero-sheen-b';

  function selectShade(nextId: ShadeId) {
    setSlide((curr) =>
      curr.activeId === nextId
        ? curr
        : { activeId: nextId, prevId: curr.activeId, tick: curr.tick + 1, isManual: true },
    );
  }

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSlide((curr) => {
        const idx = HERO_SWATCHES.findIndex((s) => s.id === curr.activeId);
        const next = HERO_SWATCHES[(idx + 1) % HERO_SWATCHES.length] ?? HERO_SWATCHES[0]!;
        return {
          activeId: next.id,
          prevId: curr.activeId,
          tick: curr.tick + 1,
          isManual: false,
        };
      });
    }, cycleMs);

    return () => window.clearTimeout(timer);
  }, [isPaused, tick, cycleMs]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative flex min-h-[580px] flex-col justify-end overflow-hidden bg-navy-deep text-white sm:min-h-[630px] lg:block lg:h-[620px] lg:min-h-0"
    >
      <div className="absolute inset-0 overflow-hidden">
        {HERO_SWATCHES.map((swatch) => {
          const isActive = swatch.id === activeId;
          const isPrev = swatch.id === prevId && swatch.id !== activeId;
          const layerClass = isActive
            ? tick > 0
              ? `z-[2] opacity-100 ${sweepParityClass}`
              : 'z-[2] opacity-100'
            : isPrev
              ? 'z-[1] opacity-100'
              : 'pointer-events-none z-0 opacity-0';

          return (
            <div
              key={swatch.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 ${layerClass}`}
            >
              <Image
                src={swatch.imageSrc}
                alt={swatch.imageAlt}
                fill
                unoptimized
                {...(swatch.id === 'gold'
                  ? { priority: true, fetchPriority: 'high' as const }
                  : { loading: 'eager' as const, fetchPriority: 'low' as const })}
                sizes="100vw"
                className="object-cover object-[78%_38%] min-[480px]:max-md:origin-[100%_42%] min-[480px]:max-md:scale-[1.40] min-[480px]:max-md:object-[100%_42%] md:max-lg:origin-[100%_42%] md:max-lg:scale-[1.78] md:max-lg:object-[100%_42%] lg:object-[50%_50%]"
              />
            </div>
          );
        })}

        {tick > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 left-[44%] z-[3] overflow-hidden max-lg:left-0"
          >
            <div
              key={`sheen-${tick}`}
              className={`absolute inset-y-0 left-0 w-[34%] mix-blend-soft-light ${sheenParityClass}`}
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,248,236,0) 0%, rgba(255,248,236,0.34) 50%, rgba(255,248,236,0) 100%)',
              }}
            />
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,14,16,0.04) 0%, rgba(14,14,16,0) 32%, rgba(14,14,16,0.22) 44%, rgba(14,14,16,0.78) 62%, rgba(14,14,16,0.96) 78%, rgba(14,14,16,1) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,14,16,0.94) 0%, rgba(14,14,16,0.72) 28%, rgba(14,14,16,0.20) 43%, rgba(14,14,16,0) 53%), linear-gradient(180deg, rgba(14,14,16,0.08) 0%, transparent 22%, transparent 82%, rgba(14,14,16,0.30) 100%)',
          }}
        />
      </div>

      <div className="absolute top-4 right-4 z-[6] lg:hidden">
        <HeroSwatchPill
          active={active}
          tick={tick}
          cycleMs={cycleMs}
          isPaused={isPaused}
          ringColors={MOBILE_RING_COLORS}
          variant="mobile"
          onSelect={selectShade}
        />
      </div>

      <div className="relative z-[5] mx-auto grid w-full max-w-[1260px] grid-cols-1 items-end px-5.5 pt-32 pb-6 sm:px-8 sm:pb-8 lg:h-full lg:grid-cols-[1.08fr_0.92fr] lg:pt-10 lg:pb-10">
        <HeroCopyBlock
          activePhrase={active.phrase}
          prevPhrase={prev.phrase}
          activeColor={accent.phraseColor}
          activeShimmerHi={accent.shimmerHi}
          prevColor={prevAccent.phraseColor}
          tick={tick}
        />

        <HeroSwatchPill
          active={active}
          tick={tick}
          cycleMs={cycleMs}
          isPaused={isPaused}
          ringColors={RING_COLORS}
          variant="desktop"
          onSelect={selectShade}
        />
      </div>
    </section>
  );
}
