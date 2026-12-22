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
    <section aria-label="Steel Coat Antique Series shade and sample view" className="mt-8">
      {/* Upper 2-Column Stage: Left Color Circles + Right Sample Images */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* LEFT: Clean Color Circles Only */}
        <div>
          <div className="flex items-baseline justify-between border-b border-line pb-3">
            <span className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
              Choose Shade (10)
            </span>
            <span className="text-sm font-semibold text-ink tabular-nums">
              {activeShade.code} · {activeShade.name}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Antique finish color circles"
            className="mt-6 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5"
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
                    className={`h-14 w-14 rounded-full transition-transform duration-200 group-hover:scale-105 sm:h-15 sm:w-15 ${
                      selected
                        ? 'scale-105 shadow-md ring-2 ring-ink ring-offset-4'
                        : 'shadow-sm ring-1 ring-black/12'
                    }`}
                    style={{ background: buildBrushedOrbStyle(shade) }}
                  />
                  <span
                    className={`mt-2.5 text-[11px] font-semibold tracking-[0.04em] tabular-nums ${
                      selected ? 'text-copper' : 'text-muted'
                    }`}
                  >
                    {shade.code}
                  </span>
                  <span
                    className={`mt-0.5 text-[12px] leading-tight ${
                      selected ? 'font-bold text-ink' : 'font-medium text-ink/80'
                    }`}
                  >
                    {shade.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Real Architectural Sample Images */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-surface ring-1 ring-black/8">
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
            <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2.5 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
                style={{ background: buildBrushedOrbStyle(activeShade) }}
              />
              <span className="text-xs font-semibold text-ink tabular-nums">
                {activeShade.code} · {activeShade.name}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {SAMPLE_GALLERY.map((sample) => {
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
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

      {/* Bottom Band: Description on Left + Sizes & Action Buttons on Right */}
      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* Description */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.1em] text-copper uppercase">
            Steel Coat® Antique Series · {activeShade.code}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
            {activeShade.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {activeShade.toneNote}. Spray-applied architectural brushed finish formulated for high
            adhesion and long-lasting durability directly on SS 202, 304, 316, brass, and door
            hardware with pan-India GST dispatch from our Kanpur plant.
          </p>
          <p className="mt-3 text-xs font-medium text-ink">
            Spray Application · Brushed Antique Look · 48-Hr Dispatch
          </p>
        </div>

        {/* Sizes, Price & All Buttons */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
              Pack Size
            </span>
            <strong className="font-display text-2xl font-bold text-ink tabular-nums">
              {activePack.pricePaise !== null
                ? formatPaise(activePack.pricePaise)
                : 'Quote on Request'}
            </strong>
          </div>

          <div
            role="radiogroup"
            aria-label="Antique pack sizes"
            className="mt-3 grid grid-cols-3 gap-2.5"
          >
            {ANTIQUE_PACK_OPTIONS.map((pack) => {
              const on = pack.id === activePack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSelectedPackId(pack.id)}
                  className={`flex min-h-[46px] cursor-pointer items-center justify-center border px-3 text-xs font-semibold tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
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

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {activePack.pricePaise !== null ? (
              <button
                type="button"
                onClick={handleAddToBag}
                className="btn-lux flex h-12 cursor-pointer items-center justify-center bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {isJustAdded ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
            ) : (
              <Link
                href="/contact#bulk"
                className="btn-lux flex h-12 items-center justify-center bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Request GST Quote →
              </Link>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux flex h-12 items-center justify-center border border-ink bg-white px-5 text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Order on WhatsApp →
            </a>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/cart"
                className="font-semibold text-ink underline-offset-4 hover:text-copper hover:underline"
              >
                View Shopping Bag →
              </Link>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${BRAND_CONFIG.phoneE164}`}
                className="font-medium hover:text-ink tabular-nums"
              >
                Call {BRAND_CONFIG.phoneDisplay}
              </a>
            </div>
            <Link
              href="/collections/clear-coat-and-kits"
              className="font-medium text-copper underline-offset-4 hover:underline"
            >
              + Pair with Clear Lock Topcoat
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
