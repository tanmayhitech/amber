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
 * Zero hard-edged wipes, zero fake beam flashes, zero headline layout jump:
 * the previous finish stays pinned underneath while the new PVD finish softly
 * blooms in over 780ms with a subtle 1.8% optical settle.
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
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-[#0E1822] py-10 text-white lg:h-[620px] lg:py-0">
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
              style={{ objectPosition: '50% 54%' }}
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Soft ambient metallic glow shifting color smoothly on the right staircase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] transition-[background] duration-700 ease-out"
        style={{
          background: `radial-gradient(62% 85% at 74% 48%, ${accent.auraColor} 0%, transparent 72%)`,
        }}
      />

      {/* Crisp dark wall scrim — stronger on mobile so text stays sharp over steel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,17,26,0.82) 0%, rgba(9,17,26,0.68) 60%, rgba(9,17,26,0.78) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
        style={{
          background:
            'linear-gradient(128deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.035) 34%, rgba(0,0,0,0) 48%), linear-gradient(90deg, rgba(9,17,26,0.90) 0%, rgba(12,22,33,0.68) 28%, rgba(13,24,36,0.22) 44%, rgba(14,20,26,0) 56%), linear-gradient(180deg, rgba(10,14,18,0.08) 0%, transparent 22%, transparent 80%, rgba(9,13,18,0.30) 100%)',
        }}
      />

      <div className="relative z-[5] mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-end px-5 pt-10 pb-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-[560px] self-center">
          <h1 className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-[50px] lg:text-[54px]">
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
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#EDF2F6] text-balance sm:max-w-none sm:text-[15.5px]">
            Spray on site. No removal. Clear Lock protected.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-7">
            <Link
              href="/#finishes"
              className="inline-flex h-11 items-center bg-copper px-6 text-[12.5px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-white hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Choose Your Finish →
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex min-h-[44px] items-center border-b border-white/45 py-1 text-[13.5px] font-medium text-white/90 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See 3-step guide
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/20 pt-3.5 text-[11.5px] text-[#D8E0E8] sm:mt-7 sm:gap-x-6 sm:text-[12px]">
            <span className="whitespace-nowrap">
              <strong className="font-semibold text-copper-soft">SS 202 · 304 · 316</strong>{' '}
              Compatible
            </span>
            <span className="whitespace-nowrap">
              <strong className="font-semibold text-copper-soft">500 ml · 1 Ltr · 5 Ltr</strong>
            </span>
            <span className="whitespace-nowrap">
              <strong className="font-semibold text-copper-soft">15 Min</strong> Touch-Dry
            </span>
          </div>
        </div>

        {/* S1: Unified White Pill Color Selector */}
        <div
          role="group"
          aria-label="Preview finish color"
          className="mt-7 inline-flex items-center gap-3 justify-self-start self-end rounded-full bg-white py-2 pr-3 pl-4 shadow-[0_12px_30px_rgba(0,0,0,0.28)] sm:gap-3.5 sm:pl-4.5 lg:mt-0 lg:justify-self-end"
        >
          <span className="min-w-[84px] text-[12.5px] font-semibold whitespace-nowrap text-ink transition-opacity duration-300 sm:min-w-[90px]">
            {active.label}
          </span>
          <span className="h-4 w-px shrink-0 bg-[#DDE3EA]" aria-hidden="true" />
          <div className="inline-flex items-center gap-3 sm:gap-2.5">
            {HERO_SWATCHES.map((swatch) => {
              const selected = swatch.id === active.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => selectShade(swatch.id)}
                  aria-label={swatch.label}
                  aria-pressed={selected}
                  className={`h-7 w-7 cursor-pointer rounded-full border border-black/15 transition-[transform,outline-color] duration-300 ease-out hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:h-[21px] lg:w-[21px] ${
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
