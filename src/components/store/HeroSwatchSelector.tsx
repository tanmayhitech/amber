'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HERO_SWATCHES } from '@/features/catalog/showcase';

/**
 * Locked Hero C1 — Steel-to-Gold full-bleed architectural showcase
 * with S1 minimal white pill swatch selector.
 * Pure GPU-composited CSS gradients (zero raster bytes in public/).
 */
export function HeroSwatchSelector() {
  const [activeId, setActiveId] = useState<string>(HERO_SWATCHES[0]!.id);
  const active = HERO_SWATCHES.find((s) => s.id === activeId) ?? HERO_SWATCHES[0]!;

  return (
    <section
      className="relative overflow-hidden bg-navy-deep text-white transition-[background] duration-500"
      style={{ backgroundImage: active.sheenGradient }}
    >
      {/* Subtle architectural vertical fluting echo matching locked C1 composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-30 lg:block"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.02) 18px, rgba(0,0,0,0.45) 38px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1016]/90 via-[#0b1016]/55 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[520px] max-w-[1260px] flex-col justify-between px-5 py-16 sm:px-8 lg:min-h-[600px] lg:py-20">
        <div className="max-w-xl">
          <h1 className="font-display text-[40px] leading-[1.06] font-light tracking-[-0.025em] text-white sm:text-[54px] lg:text-[62px]">
            Ordinary Steel.
            <br />
            <span className="font-bold">PVD {active.label.split(' ').at(-1)}.</span>
            <br />
            One Afternoon.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80">
            Coat installed SS 202, 304 &amp; 316 railings, elevator jambs, and hardware on site —
            clear lock protected.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/collections/all"
              className="inline-flex h-12 items-center bg-copper px-6 text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Finishes →
            </Link>
            <Link
              href="/contact#bulk"
              className="inline-flex h-12 items-center border border-white/40 px-6 text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request Trade Rates
            </Link>
          </div>
        </div>

        {/* S1 minimal white pill swatch selector */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Preview finish shade"
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-ink shadow-sm"
          >
            {HERO_SWATCHES.map((swatch) => {
              const selected = swatch.id === active.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveId(swatch.id)}
                  aria-label={`Preview ${swatch.label} (${swatch.code})`}
                  aria-pressed={selected}
                  className={`h-6 w-6 rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    selected
                      ? 'scale-110 border-navy-deep ring-2 ring-copper/60'
                      : 'border-black/15'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
            <span className="ml-1 border-l border-line pl-2.5 pr-1 text-[12px] font-semibold tracking-[0.02em] text-ink tabular-nums">
              {active.code} · {active.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
