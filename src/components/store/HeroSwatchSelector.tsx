'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HERO_SWATCHES } from '@/features/catalog/showcase';

const SHADE_ACCENTS: Readonly<
  Record<
    'gold' | 'rose' | 'copper' | 'black',
    { readonly phraseColor: string; readonly ringColor: string; readonly auraColor: string }
  >
> = {
  gold: {
    phraseColor: '#F3DFAA',
    ringColor: '#C59B38',
    auraColor: 'rgba(218, 178, 86, 0.14)',
  },
  rose: {
    phraseColor: '#F0CBC2',
    ringColor: '#B97268',
    auraColor: 'rgba(214, 146, 136, 0.14)',
  },
  copper: {
    phraseColor: '#EFC09B',
    ringColor: '#B55127',
    auraColor: 'rgba(196, 108, 62, 0.16)',
  },
  black: {
    phraseColor: '#DCE3EC',
    ringColor: '#2B323C',
    auraColor: 'rgba(155, 175, 198, 0.10)',
  },
};

/**
 * Locked Hero C1 — Luxury optical cross-dissolve across identical staircase geometry.
 * - Mobile (< lg): Unobscured gleaming steel-to-finish photo showcase on top with
 *   floating S1 swatch pill, smoothly dissolving into deep navy copy below (zero fog).
 * - Desktop (lg+): Full-bleed side-by-side editorial composition.
 */
export function HeroSwatchSelector() {
  const [activeId, setActiveId] = useState<'gold' | 'rose' | 'copper' | 'black'>('gold');
  const [prevId, setPrevId] = useState<'gold' | 'rose' | 'copper' | 'black'>('gold');
  const [tick, setTick] = useState(0);

  const active = HERO_SWATCHES.find((s) => s.id === activeId) ?? HERO_SWATCHES[0]!;
  const accent = SHADE_ACCENTS[active.id];

  function selectShade(nextId: 'gold' | 'rose' | 'copper' | 'black') {
    if (nextId === activeId) return;
    setPrevId(activeId);
    setActiveId(nextId);
    setTick((t) => t + 1);
  }

  return (
    <section className="relative overflow-hidden bg-[#0B1520] text-white lg:h-[620px]">
      {/* Mobile-first photo stage (bright & vivid on mobile; absolute full-bleed on lg+) */}
      <div className="relative h-[285px] w-full overflow-hidden sm:h-[360px] lg:absolute lg:inset-0 lg:h-full">
        {HERO_SWATCHES.map((swatch) => {
          const isActive = swatch.id === activeId;
          const isPrev = swatch.id === prevId && swatch.id !== activeId;
          const layerClass = isActive
            ? tick > 0
              ? 'z-[2] animate-hero-dissolve'
              : 'z-[2] opacity-100'
            : isPrev
              ? 'z-[1] opacity-100'
              : 'pointer-events-none z-0 opacity-0';

          return (
            <div
              key={isActive && tick > 0 ? `${swatch.id}-${tick}` : swatch.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 will-change-[opacity,transform] ${layerClass}`}
            >
              <Image
                src={swatch.imageSrc}
                alt={swatch.imageAlt}
                fill
                quality={95}
                {...(swatch.id === 'gold'
                  ? { priority: true, fetchPriority: 'high' as const }
                  : { loading: 'eager' as const, fetchPriority: 'low' as const })}
                sizes="100vw"
                className="object-cover object-[76%_38%] lg:object-[50%_54%]"
              />
            </div>
          );
        })}

        {/* Soft ambient metallic glow shifting color smoothly on the staircase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] transition-[background] duration-700 ease-out"
          style={{
            background: `radial-gradient(62% 85% at 74% 48%, ${accent.auraColor} 0%, transparent 72%)`,
          }}
        />

        {/* Mobile bottom blend into #0B1520 navy copy zone (top photo stays vivid!) */}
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
              'linear-gradient(128deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.035) 34%, rgba(0,0,0,0) 48%), linear-gradient(90deg, rgba(9,17,26,0.90) 0%, rgba(12,22,33,0.68) 28%, rgba(13,24,36,0.22) 44%, rgba(14,20,26,0) 56%), linear-gradient(180deg, rgba(10,14,18,0.08) 0%, transparent 22%, transparent 80%, rgba(9,13,18,0.30) 100%)',
          }}
        />

        {/* Mobile floating S1 pill anchored cleanly on the bottom edge of the gleaming photo */}
        <div className="absolute inset-x-4 bottom-3 z-[5] flex justify-center lg:hidden">
          <div
            role="group"
            aria-label="Preview finish color"
            className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-2.5 pl-4 shadow-[0_10px_26px_rgba(0,0,0,0.36)]"
          >
            <span className="min-w-[82px] text-[12px] font-semibold whitespace-nowrap text-ink">
              {active.label}
            </span>
            <span className="h-4 w-px shrink-0 bg-[#DDE3EA]" aria-hidden="true" />
            <div className="inline-flex items-center gap-2.5">
              {HERO_SWATCHES.map((swatch) => {
                const selected = swatch.id === active.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => selectShade(swatch.id)}
                    aria-label={swatch.label}
                    aria-pressed={selected}
                    className={`h-6.5 w-6.5 cursor-pointer rounded-full border border-black/15 transition-[transform,outline-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                      selected
                        ? 'scale-105 outline-2 outline-offset-2'
                        : 'outline-0 outline-transparent'
                    }`}
                    style={{
                      background: swatch.dotGradient,
                      ...(selected ? { outlineColor: SHADE_ACCENTS[swatch.id].ringColor } : {}),
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Copy + Desktop S1 Swatch Pill */}
      <div className="relative z-[5] mx-auto grid w-full max-w-[1260px] grid-cols-1 items-end px-5 pt-5 pb-8 sm:px-8 lg:h-full lg:grid-cols-[1.05fr_0.95fr] lg:pt-10 lg:pb-8">
        <div className="max-w-[560px] text-center lg:self-center lg:text-left">
          <h1 className="font-display text-[35px] leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            Turn Plain Steel
            <br />
            <span
              className="font-light transition-colors duration-700 ease-out"
              style={{ color: accent.phraseColor }}
            >
              {active.phrase}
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

          {/* Simplified single clean spec line */}
          <p className="mt-5 text-[12px] tracking-[0.01em] text-[#C9D4DF] lg:mt-7 lg:border-t lg:border-white/20 lg:pt-3.5">
            <strong className="font-semibold text-copper-soft">SS 202 / 304 / 316</strong>
            <span className="mx-2 text-white/35">·</span>
            <span>15 Min Touch-Dry</span>
            <span className="hidden sm:inline">
              <span className="mx-2 text-white/35">·</span>
              <span>500 ml – 5 Ltr</span>
            </span>
          </p>
        </div>

        {/* Desktop S1: Unified White Pill Color Selector */}
        <div
          role="group"
          aria-label="Preview finish color"
          className="hidden items-center gap-3.5 justify-self-end self-end rounded-full bg-white py-2 pr-3 pl-4.5 shadow-[0_12px_30px_rgba(0,0,0,0.28)] lg:inline-flex"
        >
          <span className="min-w-[90px] text-[12.5px] font-semibold whitespace-nowrap text-ink transition-opacity duration-300">
            {active.label}
          </span>
          <span className="h-4 w-px shrink-0 bg-[#DDE3EA]" aria-hidden="true" />
          <div className="inline-flex items-center gap-2.5">
            {HERO_SWATCHES.map((swatch) => {
              const selected = swatch.id === active.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => selectShade(swatch.id)}
                  aria-label={swatch.label}
                  aria-pressed={selected}
                  className={`h-[21px] w-[21px] cursor-pointer rounded-full border border-black/15 transition-[transform,outline-color] duration-300 ease-out hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    selected
                      ? 'scale-105 outline-2 outline-offset-2'
                      : 'outline-0 outline-transparent'
                  }`}
                  style={{
                    background: swatch.dotGradient,
                    ...(selected ? { outlineColor: SHADE_ACCENTS[swatch.id].ringColor } : {}),
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
