'use client';

import { useEffect, useState } from 'react';
import { StoreImage } from '@/components/media/StoreImage';

/**
 * In-memory per-tab flag:
 * - Plays cleanly on initial arrival or hard reload of `/`.
 * - Skips automatically during in-app navigation back to `/`.
 */
let introPlayedThisLoad = false;

export function SiteIntroCurtain() {
  const [visible, setVisible] = useState(() => !introPlayedThisLoad);

  function finishIntro() {
    introPlayedThisLoad = true;
    setVisible(false);
  }

  useEffect(() => {
    if (!visible) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const closeTimer = window.setTimeout(finishIntro, reducedMotion ? 10 : 1780);

    return () => {
      window.clearTimeout(closeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Gatimaan Industries"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && e.animationName === 'introCurtainLift') {
          finishIntro();
        }
      }}
      className="intro-curtain fixed inset-0 z-50 flex items-center justify-center border-b border-brass/70 bg-white px-6 text-ink"
    >
      <div className="intro-lockup flex flex-col items-center">
        <div className="flex items-center gap-4 sm:gap-5.5">
          <div className="overflow-hidden py-1">
            <div className="intro-mark relative">
              <StoreImage
                src="/preview/gi-monogram.png"
                alt="GI"
                width={96}
                height={56}
                priority
                sizes="96px"
                className="h-11 w-auto object-contain sm:h-14"
              />
              <span
                aria-hidden="true"
                className="intro-glint pointer-events-none absolute inset-y-0 -left-6 w-8 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />
            </div>
          </div>

          <span aria-hidden="true" className="intro-divider h-10 w-px bg-[#C9C4B8] sm:h-12" />

          <div className="overflow-hidden py-1">
            <div className="intro-wordmark flex flex-col justify-center leading-none">
              <span className="font-display text-[22px] font-bold tracking-[0.11em] text-ink uppercase sm:text-[28px]">
                Gatimaan
              </span>
              <span className="mt-1.5 font-display text-[9.5px] font-semibold tracking-[0.38em] text-[#4E4C47] uppercase sm:text-[11px]">
                Industries
              </span>
            </div>
          </div>
        </div>

        <span aria-hidden="true" className="intro-rule mt-5 block h-[1px] w-32 bg-brass sm:w-44" />
      </div>
    </div>
  );
}
