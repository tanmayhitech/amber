'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { BRAND_CONFIG } from '@/config/brand';
import { COMMERCE_CONFIG } from '@/config/commerce';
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
    id: 'lobby',
    label: 'Railings & Screens',
    src: '/preview/space-lobby-hq.webp',
    alt: 'Architectural lobby metal railings and lift trims finished cleanly on site',
  },
] as const;

function buildBrushedOrbStyle(shade: AntiqueShade): string {
  return [
    'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 40%)',
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px)',
    `radial-gradient(circle at 34% 30%, ${shade.highlightHex} 0%, ${shade.midHex} 56%, ${shade.shadowHex} 100%)`,
  ].join(', ');
}

export function AntiqueRangeConfigurator() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const bagCount = useCartStore((s) => s.lines.reduce((acc, l) => acc + l.quantity, 0));

  const [selectedCode, setSelectedCode] = useState<string>(ANTIQUE_SHADES[0]!.code);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(SAMPLE_GALLERY[0]!.id);
  const [selectedPackId, setSelectedPackId] = useState<(typeof ANTIQUE_PACK_OPTIONS)[number]['id']>(
    ANTIQUE_PACK_OPTIONS[0]!.id,
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const activeShade = ANTIQUE_SHADES.find((s) => s.code === selectedCode) ?? ANTIQUE_SHADES[0]!;
  const activeSample =
    SAMPLE_GALLERY.find((img) => img.id === selectedSampleId) ?? SAMPLE_GALLERY[0]!;
  const activePack =
    ANTIQUE_PACK_OPTIONS.find((p) => p.id === selectedPackId) ?? ANTIQUE_PACK_OPTIONS[0]!;
  const currentVariantKey = makeAntiqueCartVariantId(activeShade.code, activePack.id);
  const isJustAdded = addedKey === currentVariantKey;

  const lineTotalPaise = activePack.pricePaise !== null ? activePack.pricePaise * quantity : null;

  const waText =
    lineTotalPaise !== null
      ? `Hi ${BRAND_CONFIG.name}, I would like to order ${quantity}x Steel Coat Antique Series ${activeShade.code} (${activeShade.name}) — ${activePack.label} (${formatPaise(lineTotalPaise)}) with GST invoice.`
      : `Hi ${BRAND_CONFIG.name}, please share Kanpur factory rate and lead time for ${quantity}x Steel Coat Antique Series ${activeShade.code} (${activeShade.name}) — ${activePack.label}.`;
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(waText)}`;

  function handleAddToBag() {
    if (activePack.pricePaise === null) return;
    addLine(currentVariantKey, quantity);
    setAddedKey(currentVariantKey);
    window.setTimeout(
      () => setAddedKey((prev) => (prev === currentVariantKey ? null : prev)),
      1800,
    );
  }

  return (
    <section aria-label="Steel Coat Antique Series product details" className="mt-4 sm:mt-5">
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        {/* LEFT COLUMN: Clean E-Commerce Product Gallery Stage */}
        <div className="flex flex-col gap-3">
          <div className="relative h-[240px] overflow-hidden rounded-[3px] bg-navy-deep ring-1 ring-black/8 sm:h-[360px] lg:h-[420px]">
            <StoreImage
              src={activeSample.src}
              alt={activeSample.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover transition-all duration-500 ease-out"
              style={{ filter: activeShade.sampleFilter }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-22 mix-blend-soft-light transition-colors duration-500"
              style={{ backgroundColor: activeShade.midHex }}
            />
            <span className="pointer-events-none absolute right-3 bottom-3 bg-black/60 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.04em] text-white/95 backdrop-blur-sm">
              {activeSample.label}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {SAMPLE_GALLERY.map((sample) => {
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`group relative h-16 cursor-pointer overflow-hidden rounded-[2px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[72px] ${
                    active ? 'ring-2 ring-ink' : 'opacity-72 ring-1 ring-black/12 hover:opacity-100'
                  }`}
                >
                  <StoreImage
                    src={sample.src}
                    alt={sample.label}
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="sr-only">{sample.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Pure White E-Commerce Buy Box (Zero Background Shade Clutter) */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
              Steel Coat® Antique Series
            </span>
            <span className="text-[11px] font-medium text-[#2E6B47]">
              In Stock · 48-Hr Dispatch
            </span>
          </div>

          <h1 className="mt-1 font-display text-[26px] leading-tight font-bold tracking-tight text-ink sm:text-[30px]">
            {activeShade.code} · {activeShade.name}
          </h1>

          <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
            <strong className="font-display text-2xl font-bold text-ink tabular-nums">
              {lineTotalPaise !== null ? formatPaise(lineTotalPaise) : 'Quote on Request'}
            </strong>
            <span className="text-xs text-muted">{activePack.note}</span>
          </div>

          <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
            {activeShade.toneNote}. Direct spray-on brushed antique coating engineered for SS 202,
            304, 316 &amp; architectural hardware.
          </p>

          {/* Shade Swatch Circles directly on pure white */}
          <div className="mt-5 border-t border-line pt-4">
            <div className="mb-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
              <span>Finish Color</span>
              <span className="text-ink tabular-nums">10 Shades</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Antique finish color circles"
              className="grid grid-cols-4 gap-x-2 gap-y-3 sm:grid-cols-5 sm:gap-x-2.5 sm:gap-y-3.5"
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
                    className="group flex cursor-pointer flex-col items-center rounded-[4px] py-0.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-10 w-10 rounded-full transition-all duration-200 group-hover:scale-[1.07] sm:h-11 sm:w-11 ${
                        selected
                          ? 'scale-[1.07] shadow-[0_6px_14px_rgba(14,14,16,0.22),inset_0_1px_2px_rgba(255,255,255,0.5)] ring-2 ring-ink ring-offset-3 ring-offset-white'
                          : 'shadow-[0_3px_8px_rgba(14,14,16,0.12),inset_0_1px_2px_rgba(255,255,255,0.4)] ring-1 ring-black/15'
                      }`}
                      style={{ background: buildBrushedOrbStyle(shade) }}
                    />
                    <span
                      className={`mt-1.5 text-[10.5px] leading-tight transition-colors ${
                        selected
                          ? 'font-bold text-ink'
                          : 'font-medium text-muted group-hover:text-ink'
                      }`}
                    >
                      {shade.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pack Size Picker */}
          <div className="mt-4 border-t border-line pt-4">
            <span className="block text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
              Pack Size
            </span>
            <div
              role="radiogroup"
              aria-label="Antique pack sizes"
              className="mt-2 grid grid-cols-3 gap-2"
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
                    className={`h-9 cursor-pointer rounded-[2px] border px-2 text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      on
                        ? 'border-ink bg-navy-deep text-white'
                        : 'border-line bg-white text-ink hover:border-ink/60 hover:bg-surface'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Primary Purchase Controls */}
          <div className="mt-4 space-y-2.5">
            <div className="flex items-stretch gap-2.5">
              <div
                aria-label="Quantity"
                className="inline-flex h-11 shrink-0 items-center rounded-[2px] border border-line bg-white"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(COMMERCE_CONFIG.minCartQty, q - 1))}
                  className="h-full w-9 cursor-pointer text-sm font-semibold text-ink hover:bg-surface"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-bold text-ink tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(COMMERCE_CONFIG.maxCartQty, q + 1))}
                  className="h-full w-9 cursor-pointer text-sm font-semibold text-ink hover:bg-surface"
                >
                  +
                </button>
              </div>

              {activePack.pricePaise !== null ? (
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="btn-lux flex h-11 flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  {isJustAdded ? 'Added to Bag ✓' : 'Add to Bag'}
                </button>
              ) : (
                <Link
                  href="/contact#bulk"
                  className="btn-lux flex h-11 flex-1 items-center justify-center rounded-[2px] bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Request GST Quote →
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux flex h-10 flex-1 items-center justify-center rounded-[2px] border border-ink bg-white px-4 text-[11.5px] font-bold tracking-[0.06em] text-ink uppercase hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Order on WhatsApp →
              </a>
              <Link
                href="/cart"
                className="inline-flex h-10 items-center px-2 text-xs font-semibold whitespace-nowrap text-ink underline-offset-4 hover:text-copper hover:underline tabular-nums"
              >
                {bagCount > 0 ? `View Bag (${bagCount}) →` : 'View Bag →'}
              </Link>
            </div>
          </div>

          <p className="mt-4 border-t border-line pt-3 text-[11px] text-muted">
            HSN Tax Invoice Included · Spray Application · Pan-India Kanpur Dispatch
          </p>
        </div>
      </div>
    </section>
  );
}
