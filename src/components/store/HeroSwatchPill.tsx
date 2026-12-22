'use client';

import type { CSSProperties } from 'react';
import { HERO_SWATCHES, type HeroShadeSwatch } from '@/features/catalog/showcase';

interface HeroSwatchPillProps {
  readonly active: HeroShadeSwatch;
  readonly prev: HeroShadeSwatch;
  readonly tick: number;
  readonly cycleMs: number;
  readonly isPaused: boolean;
  readonly ringColors: Readonly<Record<HeroShadeSwatch['id'], string>>;
  readonly variant: 'mobile' | 'desktop';
  readonly onSelect: (id: HeroShadeSwatch['id']) => void;
}

/**
 * Shared S1 white swatch selector with masked vertical label roll and a
 * Swiss-watch hairline progress ring gliding around the active metallic bead.
 */
export function HeroSwatchPill({
  active,
  prev,
  tick,
  cycleMs,
  isPaused,
  ringColors,
  variant,
  onSelect,
}: HeroSwatchPillProps) {
  const isMobile = variant === 'mobile';
  const dotSizeClass = isMobile ? 'h-6 w-6' : 'h-[21px] w-[21px] hover:scale-110';
  const ringBox = isMobile ? 32 : 29;
  const ringRadius = isMobile ? 14.5 : 13;
  const ringCirc = 2 * Math.PI * ringRadius;

  return (
    <div
      role="group"
      aria-label="Preview finish color"
      className={
        isMobile
          ? 'inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-2.5 pl-4 shadow-[0_10px_26px_rgba(0,0,0,0.36)]'
          : 'hidden items-center gap-3.5 justify-self-end self-end rounded-full bg-white py-2 pr-3 pl-4.5 shadow-[0_12px_30px_rgba(0,0,0,0.28)] lg:inline-flex'
      }
    >
      <span
        className={`relative inline-grid overflow-hidden text-left font-semibold whitespace-nowrap text-ink ${
          isMobile ? 'min-w-[84px] text-[12px]' : 'min-w-[92px] text-[12.5px]'
        }`}
      >
        {tick > 0 && (
          <span
            key={`pl-out-${tick}`}
            aria-hidden="true"
            className="animate-pill-out col-start-1 row-start-1"
          >
            {prev.label}
          </span>
        )}
        <span
          key={`pl-in-${tick}`}
          className={`col-start-1 row-start-1 ${tick > 0 ? 'animate-pill-in' : ''}`}
        >
          {active.label}
        </span>
      </span>

      <span className="h-4 w-px shrink-0 bg-[#DDE3EA]" aria-hidden="true" />

      <div className="inline-flex items-center gap-2">
        {HERO_SWATCHES.map((swatch) => {
          const selected = swatch.id === active.id;
          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => onSelect(swatch.id)}
              aria-label={swatch.label}
              aria-pressed={selected}
              className={`relative flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                isMobile ? 'h-8 w-8' : 'h-[29px] w-[29px]'
              }`}
            >
              {selected && (
                <svg
                  key={`ring-${tick}`}
                  width={ringBox}
                  height={ringBox}
                  viewBox={`0 0 ${ringBox} ${ringBox}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -rotate-90"
                >
                  <circle
                    cx={ringBox / 2}
                    cy={ringBox / 2}
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(16, 26, 36, 0.12)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={ringBox / 2}
                    cy={ringBox / 2}
                    r={ringRadius}
                    fill="none"
                    stroke={ringColors[swatch.id]}
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringCirc}
                    className="animate-hero-ring"
                    style={
                      {
                        '--ring-circ': `${ringCirc}`,
                        '--cycle-ms': `${cycleMs}ms`,
                        animationPlayState: isPaused ? 'paused' : 'running',
                      } as CSSProperties
                    }
                  />
                </svg>
              )}
              <span
                className={`block rounded-full border border-black/15 transition-transform duration-300 ease-out ${dotSizeClass} ${
                  selected ? 'scale-100' : 'scale-95'
                }`}
                style={{ background: swatch.dotGradient }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
