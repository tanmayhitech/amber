'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HERO_SWATCHES } from '@/features/catalog/showcase';

const SHADE_ACCENTS: Readonly<
  Record<
    'gold' | 'rose' | 'copper' | 'black',
    {
      readonly phraseColor: string;
      readonly sheenGlow: string;
      readonly ringColor: string;
    }
  >
> = {
  gold: {
    phraseColor: '#F5DEA0',
    sheenGlow:
      'linear-gradient(90deg, transparent 0%, rgba(242,208,107,0.42) 50%, transparent 100%)',
    ringColor: '#C8A24A',
  },
  rose: {
    phraseColor: '#F2CBC0',
    sheenGlow:
      'linear-gradient(90deg, transparent 0%, rgba(232,178,169,0.46) 50%, transparent 100%)',
    ringColor: '#C27A6E',
  },
  copper: {
    phraseColor: '#F2BE94',
    sheenGlow:
      'linear-gradient(90deg, transparent 0%, rgba(218,141,92,0.48) 50%, transparent 100%)',
    ringColor: '#B55127',
  },
  black: {
    phraseColor: '#DCE3EC',
    sheenGlow:
      'linear-gradient(90deg, transparent 0%, rgba(190,206,224,0.34) 50%, transparent 100%)',
    ringColor: '#2E3540',
  },
};

/**
 * Locked Hero C1 — Real steel-to-finish photography with smooth left-to-right
 * PVD coating reveal wipe + metallic shimmer sweep on swatch switch.
 * All 4 hero layers preload eagerly (only gold carries priority/fetchPriority="high")
 * so shade changes play instantly with zero network flicker.
 */
export function HeroSwatchSelector() {
  const [activeId, setActiveId] = useState<'gold' | 'rose' | 'copper' | 'black'>('gold');
  const [prevId, setPrevId] = useState<'gold' | 'rose' | 'copper' | 'black'>('gold');
  const [transitionTick, setTransitionTick] = useState(0);

  const active = HERO_SWATCHES.find((s) => s.id === activeId) ?? HERO_SWATCHES[0]!;
  const accent = SHADE_ACCENTS[active.id];

  function selectShade(nextId: 'gold' | 'rose' | 'copper' | 'black') {
    if (nextId === activeId) return;
    setPrevId(activeId);
    setActiveId(nextId);
    setTransitionTick((t) => t + 1);
  }

  return (
    <section className="relative flex h-[580px] items-center overflow-hidden bg-[#0E1822] text-white lg:h-[620px]">
      {HERO_SWATCHES.map((swatch) => {
        const isActive = swatch.id === activeId;
        const isPrev = swatch.id === prevId && swatch.id !== activeId;
        const layerClass = isActive
          ? transitionTick > 0
            ? 'z-[1] animate-coating-reveal opacity-100'
            : 'z-[1] opacity-100 brightness-[1.03] contrast-[1.04] saturate-[1.12]'
          : isPrev
            ? 'z-0 opacity-100'
            : 'z-0 pointer-events-none opacity-0';

        return (
          <div
            key={isActive && transitionTick > 0 ? `${swatch.id}-${transitionTick}` : swatch.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 will-change-[clip-path,transform] ${layerClass}`}
          >
            <Image
              src={swatch.imageSrc}
              alt={swatch.imageAlt}
              fill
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

      {/* One-shot metallic light beam sweeping left->right across steel on color switch */}
      {transitionTick > 0 && (
        <div
          key={`sweep-${transitionTick}`}
          aria-hidden="true"
          className="animate-coating-sweep pointer-events-none absolute inset-y-0 left-0 z-[2] w-[42%]"
          style={{ background: accent.sheenGlow }}
        />
      )}

      {/* Refined architectural dark wall scrim (keeps right staircase metal vivid & bright) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(128deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.04) 34%, rgba(0,0,0,0) 48%), linear-gradient(90deg, rgba(9,17,26,0.90) 0%, rgba(12,22,33,0.68) 28%, rgba(13,24,36,0.22) 44%, rgba(14,20,26,0) 56%), linear-gradient(180deg, rgba(10,14,18,0.10) 0%, transparent 22%, transparent 78%, rgba(9,13,18,0.34) 100%)',
        }}
      />

      <div className="relative z-[4] mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-end px-5 pt-10 pb-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-[560px] self-center">
          <h1 className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-[50px] lg:text-[54px]">
            Turn Plain Steel
            <br />
            <span
              key={`phrase-${active.id}`}
              className="inline-block animate-phrase-settle font-light"
              style={{ color: accent.phraseColor }}
            >
              {active.phrase}
            </span>
            <br />
            In One Afternoon.
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#EDF2F6]">
            Spray on site. No removal. Clear Lock protected.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/#finishes"
              className="inline-flex h-11 items-center bg-copper px-6 text-[12.5px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-white hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Choose Your Finish →
            </Link>
            <Link
              href="/#how-it-works"
              className="border-b border-white/45 py-1.5 text-[13.5px] font-medium text-white/90 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See 3-step guide
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-3.5 text-[12px] text-[#D8E0E8]">
            <span>
              <strong className="font-semibold text-copper-soft">SS 202 · 304 · 316</strong>{' '}
              Compatible
            </span>
            <span>
              <strong className="font-semibold text-copper-soft">500 ml · 1 Ltr · 5 Ltr</strong>{' '}
              Packs
            </span>
            <span>
              <strong className="font-semibold text-copper-soft">15 Min</strong> Touch-Dry
            </span>
          </div>
        </div>

        {/* S1: Unified White Pill Color Selector with active metallic ring glow */}
        <div
          role="group"
          aria-label="Preview finish color"
          className="inline-flex items-center gap-3.5 justify-self-start self-end rounded-full bg-white py-2 pr-3 pl-4.5 shadow-[0_12px_30px_rgba(0,0,0,0.28)] lg:justify-self-end"
        >
          <span
            key={`lbl-${active.id}`}
            className="animate-phrase-settle min-w-[90px] text-[12.5px] font-semibold whitespace-nowrap text-ink"
          >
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
                  className={`h-[21px] w-[21px] cursor-pointer rounded-full border border-black/15 transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    selected ? 'scale-110 outline-2 outline-offset-2' : ''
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
