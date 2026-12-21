'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { HERO_SWATCHES } from '@/features/catalog/showcase';

/**
 * Locked Hero C1 — Real steel-to-gold architectural staircase photography
 * with diagonal dark wall scrim + S1 unified white pill swatch selector.
 * Only the primary gold LCP layer uses priority + fetchPriority="high".
 */
export function HeroSwatchSelector() {
  const [activeId, setActiveId] = useState<'gold' | 'rose' | 'copper' | 'black'>('gold');
  const active = HERO_SWATCHES.find((s) => s.id === activeId) ?? HERO_SWATCHES[0]!;

  return (
    <section className="relative flex h-[580px] items-center overflow-hidden bg-[#0E1822] text-white lg:h-[620px]">
      {HERO_SWATCHES.map((swatch) => {
        const isActive = swatch.id === active.id;
        return (
          <div
            key={swatch.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-300 ${
              isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <StoreImage
              src={swatch.imageSrc}
              alt={swatch.imageAlt}
              fill
              priority={swatch.id === 'gold'}
              sizes="100vw"
              objectPosition="50% 54%"
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Diagonal brushed wall scrim matching locked C1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(128deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 24%, rgba(255,255,255,0.042) 34%, rgba(255,255,255,0) 43%, rgba(0,0,0,0.22) 52%, rgba(0,0,0,0) 60%), linear-gradient(90deg, rgba(9,17,26,0.92) 0%, rgba(12,22,33,0.74) 28%, rgba(13,24,36,0.30) 44%, rgba(14,20,26,0) 58%), linear-gradient(180deg, rgba(10,14,18,0.14) 0%, transparent 22%, transparent 72%, rgba(9,13,18,0.56) 100%)',
        }}
      />

      <div className="relative z-[2] mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-end px-5 pt-10 pb-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-[560px] self-center">
          <h1 className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-[50px] lg:text-[54px]">
            Turn Plain Steel
            <br />
            <span className="font-light text-[#F4E8DE]">{active.phrase}</span>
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

        {/* S1: Unified White Pill Color Selector */}
        <div
          role="group"
          aria-label="Preview finish color"
          className="inline-flex items-center gap-3.5 justify-self-start self-end rounded-full bg-white py-2 pr-2.5 pl-4.5 shadow-[0_12px_30px_rgba(0,0,0,0.34)] lg:justify-self-end"
        >
          <span className="min-w-[84px] text-[12.5px] font-semibold whitespace-nowrap text-ink">
            {active.label}
          </span>
          <span className="h-4 w-px shrink-0 bg-[#DDE3EA]" aria-hidden="true" />
          <div className="inline-flex items-center gap-2">
            {HERO_SWATCHES.map((swatch) => {
              const selected = swatch.id === active.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveId(swatch.id)}
                  aria-label={swatch.label}
                  aria-pressed={selected}
                  className={`h-5 w-5 rounded-full border border-black/15 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    selected ? 'scale-105 outline-1.5 outline-offset-2 outline-ink' : ''
                  }`}
                  style={{ background: swatch.dotGradient }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
