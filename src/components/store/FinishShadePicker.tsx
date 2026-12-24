'use client';

import { useState } from 'react';
import {
  buildShadeOrbBackground,
  type FinishFamilyKind,
  type FinishShade,
} from '@/features/catalog/showcase';

interface FinishShadePickerProps {
  readonly family: FinishFamilyKind;
  readonly radioLabel: string;
  readonly shades: readonly FinishShade[];
  readonly activeShade: FinishShade;
  readonly previewShade: FinishShade;
  readonly hoveredCode: string | null;
  readonly isLargePalette: boolean;
  readonly onSelect: (code: string) => void;
  readonly onHover: (code: string | null) => void;
}

export function FinishShadePicker({
  family,
  radioLabel,
  shades,
  activeShade,
  previewShade,
  hoveredCode,
  isLargePalette,
  onSelect,
  onHover,
}: FinishShadePickerProps) {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const useMobileRail = isLargePalette && !showAllMobile;

  return (
    <div className="mt-2.5 border-t border-line pt-2.5 sm:mt-3.5 sm:pt-3.5">
      <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs sm:mb-2.5">
        <span className="text-[11px] font-medium tracking-[0.09em] text-muted uppercase">
          Select Shade
        </span>

        <div className="flex items-center gap-3">
          {isLargePalette && (
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="-my-2 inline-flex min-h-[40px] cursor-pointer items-center px-1 text-[11.5px] font-medium text-copper underline-offset-4 hover:underline sm:hidden"
            >
              {showAllMobile ? 'Swipe Row ▴' : 'View All 25 ▾'}
            </button>
          )}
          <span className="hidden text-[11.5px] font-medium text-ink transition-opacity duration-150 sm:inline">
            {hoveredCode && previewShade.code !== activeShade.code ? (
              <>
                {previewShade.name}{' '}
                <span className="text-muted tabular-nums">({previewShade.code})</span>
              </>
            ) : (
              <span className="text-muted">{shades.length} Finishes</span>
            )}
          </span>
        </div>
      </div>

      <div className="relative">
        <div
          role="radiogroup"
          aria-label={radioLabel}
          className={
            useMobileRail
              ? '-mx-4 flex snap-x items-center gap-2 overflow-x-auto px-4 py-1.5 pr-10 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-[repeat(7,auto)] sm:justify-between sm:gap-y-2 sm:overflow-visible sm:p-0'
              : isLargePalette
                ? 'grid w-full grid-cols-[repeat(5,auto)] justify-between gap-y-2 sm:grid-cols-[repeat(7,auto)] sm:gap-y-2'
                : 'grid max-w-[320px] grid-cols-5 gap-2.5 sm:gap-3'
          }
        >
          {shades.map((shade) => {
            const selected = shade.code === activeShade.code;
            return (
              <button
                key={shade.code}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`${shade.code} ${shade.name}`}
                onClick={(e) => {
                  onSelect(shade.code);
                  if (useMobileRail && window.innerWidth < 640) {
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      block: 'nearest',
                      inline: 'center',
                    });
                  }
                }}
                onMouseEnter={() => onHover(shade.code)}
                onMouseLeave={() => onHover(null)}
                className={`group relative flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink sm:h-10 sm:w-10 ${
                  useMobileRail ? 'shrink-0 snap-center sm:shrink' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 hidden -translate-x-1/2 translate-y-1 rounded-[2px] bg-navy-deep px-2.5 py-1 text-[10.5px] font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:block"
                >
                  {shade.name} · {shade.code}
                </span>
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all duration-150 ease-out group-hover:-translate-y-px group-hover:scale-[1.08] ${
                    isLargePalette
                      ? 'h-9 w-9 sm:h-[36px] sm:w-[36px]'
                      : 'h-9.5 w-9.5 sm:h-[38px] sm:w-[38px]'
                  } ${
                    selected
                      ? 'shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)] ring-[1.75px] ring-ink ring-offset-2 ring-offset-white'
                      : 'shadow-[inset_0_0_0_1px_rgba(0,0,0,0.14),0_1px_2px_rgba(14,14,16,0.08)] group-hover:ring-1 group-hover:ring-ink/45 group-hover:ring-offset-2 group-hover:ring-offset-white'
                  }`}
                  style={{ background: buildShadeOrbBackground(shade, family) }}
                />
              </button>
            );
          })}
        </div>
        {useMobileRail && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -right-4 w-10 bg-gradient-to-l from-white via-white/85 to-transparent sm:hidden"
          />
        )}
      </div>
    </div>
  );
}
