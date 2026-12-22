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
  gold: { phraseColor: '#F3DFAA', shimmerHi: '#FFF9E4', ringColor: '#C59B38' },
  rose: { phraseColor: '#F0CBC2', shimmerHi: '#FFF1EC', ringColor: '#B97268' },
  copper: { phraseColor: '#EFC09B', shimmerHi: '#FFF0DF', ringColor: '#B55127' },
  black: { phraseColor: '#DCE3EC', shimmerHi: '#FFFFFF', ringColor: '#2B323C' },
};

const RING_COLORS: Readonly<Record<ShadeId, string>> = {
  gold: SHADE_ACCENTS.gold.ringColor,
  rose: SHADE_ACCENTS.rose.ringColor,
  copper: SHADE_ACCENTS.copper.ringColor,
  black: SHADE_ACCENTS.black.ringColor,
};

interface HeroSlideState {
  readonly activeId: ShadeId;
  readonly prevId: ShadeId;
  readonly tick: number;
  readonly isManual: boolean;
}

/**
 * Locked Hero C1 — Feathered liquid-metal coating sweep across pixel-locked
 * bare-steel staircase photography + masked kinetic headline roll & metallic shimmer.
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
      className="relative overflow-hidden bg-[#0B1520] text-white lg:h-[620px]"
    >
      {/* Mobile-first photo stage; permanently mounted layers prevent decode flicker */}
      <div className="relative h-[285px] w-full overflow-hidden sm:h-[360px] lg:absolute lg:inset-0 lg:h-full">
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
                className="object-cover object-[82%_48%] lg:object-[50%_50%]"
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

        {/* Mobile bottom blend into #0B1520 navy copy zone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-24 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,21,32,0) 0%, rgba(11,21,32,0.72) 72%, rgba(11,21,32,1) 100%)',
          }}
        />

        {/* Desktop directional scrim strictly behind left typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(9,17,26,0.90) 0%, rgba(12,22,33,0.68) 28%, rgba(13,24,36,0.18) 43%, rgba(14,20,26,0) 53%), linear-gradient(180deg, rgba(10,14,18,0.08) 0%, transparent 22%, transparent 82%, rgba(9,13,18,0.28) 100%)',
          }}
        />

        {/* Mobile floating S1 swatch pill */}
        <div className="absolute inset-x-4 bottom-3 z-[5] flex justify-center lg:hidden">
          <HeroSwatchPill
            active={active}
            prev={prev}
            tick={tick}
            cycleMs={cycleMs}
            isPaused={isPaused}
            ringColors={RING_COLORS}
            variant="mobile"
            onSelect={selectShade}
          />
        </div>
      </div>

      {/* Hero Copy + Desktop S1 Swatch Pill */}
      <div className="relative z-[5] mx-auto grid w-full max-w-[1260px] grid-cols-1 items-end px-5 pt-5 pb-8 sm:px-8 lg:h-full lg:grid-cols-[1.05fr_0.95fr] lg:pt-10 lg:pb-8">
        <div className="max-w-[560px] text-center lg:self-center lg:text-left">
          <h1 className="font-display text-[35px] leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            Turn Plain Steel
            <br />
            <span className="relative -mb-[0.08em] inline-grid overflow-hidden pb-[0.08em] align-top">
              {tick > 0 && (
                <span
                  key={`phrase-out-${tick}`}
                  aria-hidden="true"
                  className="animate-hero-phrase-out col-start-1 row-start-1 font-light whitespace-nowrap"
                  style={{ color: prevAccent.phraseColor }}
                >
                  {prev.phrase}
                </span>
              )}
              <span
                key={`phrase-in-${tick}`}
                className={`hero-metal-shimmer col-start-1 row-start-1 font-light whitespace-nowrap ${
                  tick > 0 ? 'animate-hero-phrase-in animate-hero-shimmer' : ''
                }`}
                style={
                  {
                    '--metal-base': accent.phraseColor,
                    '--metal-hi': accent.shimmerHi,
                    color: accent.phraseColor,
                  } as CSSProperties
                }
              >
                {active.phrase}
              </span>
            </span>
            <br />
            In One Afternoon.
          </h1>
          <p className="mx-auto mt-3.5 max-w-[34ch] text-[14.5px] leading-relaxed text-[#E4ECF3] text-balance lg:mx-0 lg:mt-4 lg:max-w-none lg:text-[15.5px]">
            Spray on site. No removal. Clear Lock protected.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:mt-7 lg:justify-start">
            <Link
              href="/#finishes"
              className="inline-flex h-11 items-center bg-copper px-6 text-[12.5px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-white hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Choose Your Finish →
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-medium text-white/90 underline decoration-white/45 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See 3-step guide
            </Link>
          </div>

          <p className="mt-5 text-[12px] tracking-[0.01em] text-[#C9D4DF] lg:mt-7 lg:border-t lg:border-white/20 lg:pt-3.5">
            <strong className="font-semibold text-copper-soft">60+ Shades</strong>
            <span className="mx-2 text-white/35">·</span>
            <span>15 Min Touch-Dry</span>
            <span className="mx-2 text-white/35">·</span>
            <span>3 Pack Sizes</span>
          </p>
        </div>

        <HeroSwatchPill
          active={active}
          prev={prev}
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
