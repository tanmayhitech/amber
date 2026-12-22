'use client';

import type { CSSProperties } from 'react';
import { HERO_SWATCHES, type HeroShadeSwatch } from '@/features/catalog/showcase';

interface HeroSwatchPillProps {
  readonly active: HeroShadeSwatch;
  readonly tick: number;
  readonly cycleMs: number;
  readonly isPaused: boolean;
  readonly ringColors: Readonly<Record<HeroShadeSwatch['id'], string>>;
  readonly variant: 'mobile' | 'desktop';
  readonly onSelect: (id: HeroShadeSwatch['id']) => void;
}

/**
 * Minimal S1 floating swatch selector — pure metallic finish beads without
 * redundant shade text (the headline announces the active finish), accented by
 * a circular progress arc. Smoked dark-glass on mobile Variant 1; frosted white
 * on desktop bottom-right.
 */
export function HeroSwatchPill({
  active,
  tick,
  cycleMs,
  isPaused,
  ringColors,
  variant,
  onSelect,
}: HeroSwatchPillProps) {
  const isMobile = variant === 'mobile';
  const dotSizeClass = isMobile ? 'h-[22px] w-[22px]' : 'h-[21px] w-[21px] group-hover:scale-110';
  const ringBox = isMobile ? 32 : 30;
  const ringRadius = isMobile ? 14.2 : 13.4;
  const ringCirc = 2 * Math.PI * ringRadius;
  const trackStroke = isMobile ? 'rgba(255, 255, 255, 0.20)' : 'rgba(20, 20, 22, 0.12)';

  return (
    <div
      role="group"
      aria-label="Preview finish color"
      className={
        isMobile
          ? 'inline-flex items-center gap-1.5 rounded-full bg-[#121214]/60 px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.36)] ring-1 ring-white/25 backdrop-blur-md'
          : 'hidden items-center gap-2 justify-self-end self-end rounded-full bg-white/95 px-2.5 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.34)] ring-1 ring-black/8 backdrop-blur-md lg:inline-flex'
      }
    >
      {HERO_SWATCHES.map((swatch) => {
        const selected = swatch.id === active.id;
        return (
          <button
            key={swatch.id}
            type="button"
            title={swatch.label}
            onClick={() => onSelect(swatch.id)}
            aria-label={swatch.label}
            aria-pressed={selected}
            className={`group relative flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isMobile
                ? 'h-8 w-8 focus-visible:outline-white'
                : 'h-[30px] w-[30px] focus-visible:outline-ink'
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
                  stroke={trackStroke}
                  strokeWidth="1.5"
                />
                <circle
                  cx={ringBox / 2}
                  cy={ringBox / 2}
                  r={ringRadius}
                  fill="none"
                  stroke={isMobile ? '#E8D5A8' : ringColors[swatch.id]}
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
              className={`block rounded-full border shadow-[inset_0_1px_2px_rgba(255,255,255,0.45)] transition-transform duration-300 ease-out ${dotSizeClass} ${
                isMobile ? 'border-white/25' : 'border-black/15'
              } ${selected ? 'scale-100' : 'scale-95'}`}
              style={{ background: swatch.dotGradient }}
            />
          </button>
        );
      })}
    </div>
  );
}
