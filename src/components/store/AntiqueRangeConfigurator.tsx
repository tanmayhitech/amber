'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { BRAND_CONFIG } from '@/config/brand';
import { useCartStore } from '@/features/cart/store';
import {
  ANTIQUE_PACK_OPTIONS,
  ANTIQUE_SHADES,
  makeAntiqueCartVariantId,
  type AntiqueShade,
} from '@/features/catalog/showcase';

const SAMPLE_GALLERY = [
  {
    id: 'hardware',
    label: 'Hardware & Pulls',
    src: '/preview/poster-antique-hq.webp',
    alt: 'Brushed antique architectural cabinet hardware finished with Steel Coat',
  },
  {
    id: 'bars',
    label: 'Handles & Bars',
    src: '/preview/space-hardware-hq.webp',
    alt: 'Architectural door handles and square bars coated in brushed metallic tones',
  },
  {
    id: 'architectural',
    label: 'Lobby & Fluted Metal',
    src: '/preview/why-plant-hq.webp',
    alt: 'Architectural fluted panel and staircase handrail finished cleanly on site',
  },
] as const;

function buildBrushedOrbStyle(shade: AntiqueShade): string {
  return `radial-gradient(circle at 32% 28%, ${shade.highlightHex} 0%, ${shade.midHex} 56%, ${shade.shadowHex} 100%)`;
}

export function AntiqueRangeConfigurator() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);

  const [selectedCode, setSelectedCode] = useState<string>(ANTIQUE_SHADES[0]!.code);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(SAMPLE_GALLERY[0]!.id);
  const [selectedPackId, setSelectedPackId] = useState<(typeof ANTIQUE_PACK_OPTIONS)[number]['id']>(
    ANTIQUE_PACK_OPTIONS[0]!.id,
  );
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const activeShade = ANTIQUE_SHADES.find((s) => s.code === selectedCode) ?? ANTIQUE_SHADES[0]!;
  const activeSample =
    SAMPLE_GALLERY.find((img) => img.id === selectedSampleId) ?? SAMPLE_GALLERY[0]!;
  const activePack =
    ANTIQUE_PACK_OPTIONS.find((p) => p.id === selectedPackId) ?? ANTIQUE_PACK_OPTIONS[0]!;
  const currentVariantKey = makeAntiqueCartVariantId(activeShade.code, activePack.id);
  const isJustAdded = addedKey === currentVariantKey;

  const waText =
    activePack.pricePaise !== null
      ? `Hi ${BRAND_CONFIG.name}, I would like to order Steel Coat Antique Series ${activeShade.code} (${activeShade.name}) — ${activePack.label} (${formatPaise(activePack.pricePaise)}) with GST invoice.`
      : `Hi ${BRAND_CONFIG.name}, please share Kanpur factory rate and lead time for Steel Coat Antique Series ${activeShade.code} (${activeShade.name}) — ${activePack.label}.`;
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(waText)}`;

  function handleAddToBag() {
    if (activePack.pricePaise === null) return;
    addLine(currentVariantKey, 1);
    setAddedKey(currentVariantKey);
    window.setTimeout(
      () => setAddedKey((prev) => (prev === currentVariantKey ? null : prev)),
      1800,
    );
  }

  return (
    <section aria-label="Steel Coat Antique Series configurator" className="mt-5">
      {/* First-Screen 2-Column Stage: Color Circles (Left) + Sample Images (Right) */}
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* LEFT: Pure Color Circles Only (zero nested card clutter) */}
        <div
          role="radiogroup"
          aria-label="Antique finish color circles"
          className="grid grid-cols-4 gap-x-2.5 gap-y-4 sm:grid-cols-5 sm:gap-x-3 sm:gap-y-5"
        >
          {ANTIQUE_SHADES.map((shade) => {
            const selected = shade.code === activeShade.code;
            return (
              <button
                key={shade.code}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSelectedCode(shade.code)}
                className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <span
                  aria-hidden="true"
                  className={`h-11 w-11 rounded-full transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 ${
                    selected
                      ? 'scale-105 shadow-md ring-2 ring-ink ring-offset-3'
                      : 'shadow-sm ring-1 ring-black/12'
                  }`}
                  style={{ background: buildBrushedOrbStyle(shade) }}
                />
                <span
                  className={`mt-2 text-[11px] leading-tight ${
                    selected ? 'font-bold text-ink' : 'font-medium text-muted'
                  }`}
                >
                  {shade.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* RIGHT: Clean Sample Photo + Compact 3-Thumbnail Strip */}
        <div>
          <div className="relative h-[220px] overflow-hidden rounded-[3px] bg-surface ring-1 ring-black/8 sm:h-[260px]">
            <StoreImage
              src={activeSample.src}
              alt={activeSample.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 mix-blend-color transition-colors duration-300"
              style={{ backgroundColor: activeShade.midHex }}
            />
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2.5">
            {SAMPLE_GALLERY.map((sample) => {
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`relative h-14 cursor-pointer overflow-hidden rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    active ? 'ring-2 ring-ink' : 'opacity-70 ring-1 ring-black/10 hover:opacity-100'
                  }`}
                >
                  <StoreImage
                    src={sample.src}
                    alt={sample.label}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                  <span className="sr-only">{sample.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact Lower Bar: Description (Left) + Size, Price & Buttons (Right) */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 border-t border-line pt-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {activeShade.code} · {activeShade.name}
          </h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            {activeShade.toneNote}. Spray-applied brushed antique finish for SS 202, 304, 316 &amp;
            architectural hardware. Pan-India GST dispatch from Kanpur in 48 hrs.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="radiogroup" aria-label="Antique pack sizes" className="flex flex-wrap gap-2">
              {ANTIQUE_PACK_OPTIONS.map((pack) => {
                const on = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`h-9 cursor-pointer border px-3.5 text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      on
                        ? 'border-ink bg-navy-deep text-white'
                        : 'border-line bg-white text-ink hover:border-ink/50'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>

            <strong className="font-display text-2xl font-bold text-ink tabular-nums">
              {activePack.pricePaise !== null
                ? formatPaise(activePack.pricePaise)
                : 'Quote on Request'}
            </strong>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activePack.pricePaise !== null ? (
              <button
                type="button"
                onClick={handleAddToBag}
                className="btn-lux flex h-11 min-w-[160px] flex-1 cursor-pointer items-center justify-center bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {isJustAdded ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
            ) : (
              <Link
                href="/contact#bulk"
                className="btn-lux flex h-11 min-w-[160px] flex-1 items-center justify-center bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Request GST Quote →
              </Link>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux flex h-11 min-w-[160px] flex-1 items-center justify-center border border-ink bg-white px-5 text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Order on WhatsApp →
            </a>

            <Link
              href="/cart"
              className="inline-flex h-11 items-center px-2 text-xs font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              View Bag →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
