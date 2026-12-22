'use client';

import { useEffect, useState } from 'react';
import { StoreImage } from '@/components/media/StoreImage';

/**
 * In-memory per-tab flag:
 * - Plays automatically on initial arrival or hard reload of `/`.
 * - Skips cleanly when returning to `/` via in-app navigation from `/collections/*`.
 */
let introPlayedThisLoad = false;

export function SiteIntroCurtain() {
  const [visible, setVisible] = useState(() => !introPlayedThisLoad);
  const [dismissing, setDismissing] = useState(false);

  function finishIntro() {
    introPlayedThisLoad = true;
    setVisible(false);
  }

  function handleSkip() {
    setDismissing(true);
    window.setTimeout(finishIntro, 240);
  }

  useEffect(() => {
    if (!visible) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const closeTimer = window.setTimeout(finishIntro, reducedMotion ? 10 : 1700);

    return () => {
      window.clearTimeout(closeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Gatimaan Industries storefront"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && e.animationName === 'introCurtainLift') {
          finishIntro();
        }
      }}
      className={`intro-curtain fixed inset-0 z-50 flex flex-col items-center justify-center border-b-2 border-brass bg-white px-6 text-ink transition-opacity duration-200 ${
        dismissing ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="intro-mark">
            <StoreImage
              src="/preview/gi-monogram.png"
              alt="GI"
              width={92}
              height={54}
              priority
              sizes="92px"
              className="h-11 w-auto object-contain sm:h-14"
            />
          </div>

          <span aria-hidden="true" className="intro-divider h-10 w-px bg-[#CBC8C0] sm:h-12" />

          <div className="overflow-hidden py-0.5">
            <div className="intro-wordmark flex flex-col justify-center leading-none">
              <span className="font-display text-[22px] font-bold tracking-[0.09em] text-ink uppercase sm:text-[28px]">
                Gatimaan
              </span>
              <span className="mt-1.5 font-display text-[10px] font-semibold tracking-[0.34em] text-muted uppercase sm:text-[11.5px]">
                Industries
              </span>
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="intro-rule mt-5 block h-[1.5px] w-44 bg-brass sm:w-56"
        />

        <p className="intro-sub mt-3 font-display text-[10px] font-semibold tracking-[0.24em] text-muted uppercase sm:text-[11px]">
          Steel Coat™ · Architectural PVD
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-5 bottom-5 inline-flex min-h-[44px] cursor-pointer items-center px-3 text-[10.5px] font-semibold tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:right-8 sm:bottom-7"
      >
        Skip →
      </button>
    </div>
  );
}
