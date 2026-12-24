'use client';

import { useEffect, useRef, useState } from 'react';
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
 * - Mobile (< lg): Unobstructed handrail photograph stage on top blending seamlessly
 *   into a calm Obsidian editorial copy & full-width CTA stage below.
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
  const photoParallaxRef = useRef<HTMLDivElement>(null);
  const copyFadeRef = useRef<HTMLDivElement>(null);
  const dimOverlayRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const vh = window.innerHeight || 720;
      const p = Math.min(1, y / (vh * 0.72));
      const copyP = Math.min(1, y / (vh * 0.42));

      if (photoParallaxRef.current) {
        photoParallaxRef.current.style.transform =
          y > 0 ? `translate3d(0, ${Math.round(y * 0.12)}px, 0)` : '';
      }
      if (copyFadeRef.current) {
        copyFadeRef.current.style.opacity = `${(1 - copyP).toFixed(3)}`;
        copyFadeRef.current.style.transform = `translate3d(0, ${(-y * 0.16).toFixed(1)}px, 0)`;
      }
      if (dimOverlayRef.current) {
        dimOverlayRef.current.style.opacity = `${(p * 0.46).toFixed(3)}`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="sticky top-[89px] z-0 flex flex-col overflow-hidden bg-navy-deep text-white sm:top-[101px] lg:top-[114px] lg:block lg:h-[620px]"
    >
      {/* Photographic Stage — stacked unobstructed above copy on mobile; full-bleed on lg+ */}
      <div className="relative h-[40svh] min-h-[260px] max-h-[360px] w-full overflow-hidden lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
        <div ref={photoParallaxRef} className="absolute inset-0 overflow-hidden">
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
                  className="object-cover object-[80%_48%] sm:max-lg:object-[76%_48%] lg:object-[50%_50%]"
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

          {/* Soft bottom seam into Obsidian editorial stage on mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,14,16,0.12) 0%, rgba(14,14,16,0) 24%, rgba(14,14,16,0) 64%, rgba(14,14,16,0.82) 90%, #0E0E10 100%)',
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
          <div
            ref={dimOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] bg-[#0E0E10]"
            style={{ opacity: 0 }}
          />
        </div>
      </div>

      {/* Calm Obsidian Editorial Copy Stage */}
      <div
        ref={copyFadeRef}
        className="relative z-[5] mx-auto flex w-full max-w-[1260px] flex-col justify-end bg-navy-deep px-5 pt-4 pb-6 sm:px-8 sm:pb-7 lg:h-full lg:justify-center lg:bg-transparent lg:py-8"
      >
        <div className="w-full max-w-[600px]">
          <HeroCopyBlock
            activePhrase={active.phrase}
            prevPhrase={prev.phrase}
            activeColor={accent.phraseColor}
            activeShimmerHi={accent.shimmerHi}
            prevColor={prevAccent.phraseColor}
            tick={tick}
            mobileSwatchSlot={
              <div className="mt-4 flex items-center justify-between gap-3 border-y border-white/10 py-2.5 lg:hidden">
                <span className="text-[10.5px] font-medium tracking-[0.1em] text-[#B8B6B0] uppercase">
                  Preview Finish
                </span>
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
            }
          />

          <div className="mt-5 hidden lg:block">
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
        </div>
      </div>
    </section>
  );
}
