'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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

function splitPhrase(phrase: string): { prefix: string; shade: string } {
  const idx = phrase.indexOf(' ');
  if (idx === -1) return { prefix: '', shade: phrase };
  return { prefix: phrase.slice(0, idx + 1), shade: phrase.slice(idx + 1) };
}

/**
 * Obsidian & Brushed Champagne Hero:
 * - Mobile (< lg): Locked Variant 1 Full-Bleed Poster (Left-Aligned Editorial)
 *   over wall-free gleaming metal with smoked translucent 4-bead swatch pill.
 * - Desktop (lg+): Full-bleed side-by-side steel-to-finish showcase with liquid
 *   metal coating sweep and per-letter kinetic headline wave.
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

  const activeParts = splitPhrase(active.phrase);
  const prevParts = splitPhrase(prev.phrase);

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
      {/* Full-bleed edge-to-edge photo stage; wall-free right crop on < lg */}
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

        {/* Whisper-soft studio sheen gliding over the metal zone in sync with the sweep */}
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

        {/* Mobile Layout 1: deeper velvety Obsidian scrim leaves upper handrail open */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,14,16,0.04) 0%, rgba(14,14,16,0) 32%, rgba(14,14,16,0.22) 44%, rgba(14,14,16,0.78) 62%, rgba(14,14,16,0.96) 78%, rgba(14,14,16,1) 100%)',
          }}
        />

        {/* Desktop directional Obsidian scrim strictly behind left typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,14,16,0.94) 0%, rgba(14,14,16,0.72) 28%, rgba(14,14,16,0.20) 43%, rgba(14,14,16,0) 53%), linear-gradient(180deg, rgba(14,14,16,0.08) 0%, transparent 22%, transparent 82%, rgba(14,14,16,0.30) 100%)',
          }}
        />
      </div>

      {/* Mobile Layout 1: Smoked 4-bead pill tucked cleanly in top-right (zero rail overlap!) */}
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

      {/* Editorial Left-Aligned Copy + Full-Width Mobile Thumb CTA */}
      <div className="relative z-[5] mx-auto grid w-full max-w-[1260px] grid-cols-1 items-end px-5.5 pt-32 pb-6 sm:px-8 sm:pb-8 lg:h-full lg:grid-cols-[1.05fr_0.95fr] lg:pt-10 lg:pb-8">
        <div className="max-w-[560px] text-left lg:self-center">
          <h1
            className="font-display text-[34px] leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.48)' }}
          >
            Turn Plain Steel
            <br />
            <span className="font-light whitespace-nowrap">
              <span
                className="transition-colors duration-700 ease-out"
                style={{ color: accent.phraseColor }}
              >
                {activeParts.prefix}
              </span>
              <span className="relative -mb-[0.10em] inline-grid overflow-hidden pb-[0.10em] align-top">
                <span className="sr-only">{activeParts.shade}</span>
                {tick > 0 && (
                  <span
                    key={`chars-out-${tick}`}
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex whitespace-nowrap"
                    style={{ color: prevAccent.phraseColor }}
                  >
                    {Array.from(prevParts.shade).map((ch, i) => (
                      <span
                        key={i}
                        className="animate-hero-char-out inline-block"
                        style={{ '--char-i': i } as CSSProperties}
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </span>
                    ))}
                  </span>
                )}
                <span
                  key={`chars-in-${tick}`}
                  aria-hidden="true"
                  className="col-start-1 row-start-1 inline-flex whitespace-nowrap"
                  style={
                    {
                      '--metal-base': accent.phraseColor,
                      '--metal-hi': accent.shimmerHi,
                      color: accent.phraseColor,
                    } as CSSProperties
                  }
                >
                  {Array.from(activeParts.shade).map((ch, i) => (
                    <span
                      key={i}
                      className={`inline-block ${tick > 0 ? 'animate-hero-char-in' : ''}`}
                      style={{ '--char-i': i } as CSSProperties}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              </span>
            </span>
            <br />
            In One Afternoon.
          </h1>
          <p className="mt-3 text-[13px] tracking-[0.01em] text-[#DFDDD7] sm:mt-4 sm:text-[15.5px]">
            <strong className="font-semibold text-copper-soft">60+ Shades</strong>
            <span className="mx-2 text-white/35">·</span>
            <span>15 Min Touch-Dry</span>
            <span className="mx-2 text-white/35">·</span>
            <span>3 Pack Sizes</span>
          </p>

          <div className="mt-5 flex flex-col items-stretch gap-1.5 lg:mt-7 lg:flex-row lg:items-center lg:gap-x-6 lg:gap-y-2">
            <Link
              href="/#finishes"
              className="inline-flex h-[48px] w-full items-center justify-center bg-white px-6 text-[12px] font-bold tracking-[0.06em] whitespace-nowrap text-navy-deep uppercase transition-colors hover:bg-copper-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-11 lg:w-auto lg:bg-copper lg:font-semibold lg:tracking-[0.05em] lg:text-white lg:hover:bg-white lg:hover:text-navy-deep"
            >
              Choose Your Finish →
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex min-h-[40px] items-center justify-center text-[12.5px] font-medium whitespace-nowrap text-white/80 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-[44px] lg:justify-start lg:text-[13.5px] lg:text-white/90 lg:decoration-white/45"
            >
              See 3-step guide
            </Link>
          </div>
        </div>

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
