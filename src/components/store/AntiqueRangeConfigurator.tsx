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
    'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0) 42%)',
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px)',
    `radial-gradient(circle at 34% 30%, ${shade.highlightHex} 0%, ${shade.midHex} 56%, ${shade.shadowHex} 100%)`,
  ].join(', ');
}

export function AntiqueRangeConfigurator() {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const bagCount = useCartStore((s) => s.lines.reduce((acc, l) => acc + l.quantity, 0));

  const [selectedCode, setSelectedCode] = useState<string>(ANTIQUE_SHADES[0]!.code);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(SAMPLE_GALLERY[0]!.id);
  const [selectedPackId, setSelectedPackId] = useState<(typeof ANTIQUE_PACK_OPTIONS)[number]['id']>(
    ANTIQUE_PACK_OPTIONS[0]!.id,
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const activeShade = ANTIQUE_SHADES.find((s) => s.code === selectedCode) ?? ANTIQUE_SHADES[0]!;
  const previewShade =
    (hoveredCode ? ANTIQUE_SHADES.find((s) => s.code === hoveredCode) : null) ?? activeShade;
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
    <section aria-label="Steel Coat Antique Series product details" className="mt-4 sm:mt-6">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* LEFT: Clean Architectural Sample Gallery */}
        <div className="flex flex-col gap-3">
          <div className="relative h-[250px] overflow-hidden rounded-[3px] bg-navy-deep ring-1 ring-black/8 sm:h-[360px] lg:h-[420px]">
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

        {/* RIGHT: Calm, Minimal Luxury Buy Box */}
        <div className="flex flex-col bg-white">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
            Steel Coat® Antique Series
          </p>

          <h1 className="mt-1.5 flex items-baseline gap-2.5 font-display text-[28px] leading-tight font-bold tracking-tight text-ink sm:text-[32px]">
            <span>{activeShade.name}</span>
            <span className="text-base font-normal text-muted tabular-nums">
              {activeShade.code}
            </span>
          </h1>

          <p className="mt-2 font-display text-2xl font-semibold text-ink tabular-nums">
            {lineTotalPaise !== null ? formatPaise(lineTotalPaise) : 'Quote on Request'}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">{activeShade.summary}</p>

          {/* Pure Metallic Orbs Only — Zero Sticker/Word Clutter */}
          <div className="mt-6">
            <div className="mb-3.5 flex items-baseline gap-2 text-xs">
              <span className="font-semibold tracking-[0.06em] text-muted uppercase">Color</span>
              <span aria-hidden="true" className="text-muted">
                —
              </span>
              <span className="font-medium text-ink">
                {previewShade.name}{' '}
                <span className="text-muted tabular-nums">({previewShade.code})</span>
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Antique finish colors"
              className="grid max-w-[320px] grid-cols-5 gap-3.5 sm:max-w-[340px] sm:gap-4"
            >
              {ANTIQUE_SHADES.map((shade) => {
                const selected = shade.code === activeShade.code;
                return (
                  <button
                    key={shade.code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`${shade.code} ${shade.name}`}
                    title={`${shade.code} · ${shade.name}`}
                    onClick={() => setSelectedCode(shade.code)}
                    onMouseEnter={() => setHoveredCode(shade.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    className="group flex cursor-pointer items-center justify-center rounded-full p-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-10 w-10 rounded-full transition-all duration-200 group-hover:scale-110 sm:h-11 sm:w-11 ${
                        selected
                          ? 'scale-105 shadow-[0_6px_14px_rgba(14,14,16,0.22),inset_0_1px_2px_rgba(255,255,255,0.5)] ring-2 ring-ink ring-offset-3 ring-offset-white'
                          : 'shadow-[0_3px_8px_rgba(14,14,16,0.12),inset_0_1px_2px_rgba(255,255,255,0.4)] ring-1 ring-black/15'
                      }`}
                      style={{ background: buildBrushedOrbStyle(shade) }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Pack Size Pills */}
          <div className="mt-6">
            <span className="block text-xs font-semibold tracking-[0.06em] text-muted uppercase">
              Size
            </span>
            <div
              role="radiogroup"
              aria-label="Pack size"
              className="mt-2.5 grid grid-cols-3 gap-2.5"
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
                    className={`h-10 cursor-pointer rounded-[2px] border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      on
                        ? 'border-ink bg-navy-deep text-white'
                        : 'border-[#DDD9D0] bg-white text-ink hover:border-ink hover:bg-surface'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Primary CTA + Quiet Secondary Links */}
          <div className="mt-6">
            <div className="flex items-stretch gap-2.5">
              <div
                aria-label="Quantity"
                className="inline-flex h-12 shrink-0 items-center rounded-[2px] border border-[#DDD9D0] bg-white"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(COMMERCE_CONFIG.minCartQty, q - 1))}
                  className="h-full w-10 cursor-pointer text-sm font-semibold text-ink hover:bg-surface"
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
                  className="h-full w-10 cursor-pointer text-sm font-semibold text-ink hover:bg-surface"
                >
                  +
                </button>
              </div>

              {lineTotalPaise !== null ? (
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="btn-lux flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-navy-deep px-6 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  {isJustAdded ? 'Added to Bag ✓' : 'Add to Bag'}
                </button>
              ) : (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lux flex h-12 flex-1 items-center justify-center rounded-[2px] bg-navy-deep px-6 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Get Rate on WhatsApp →
                </a>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              {lineTotalPaise !== null ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline-offset-4 hover:text-ink hover:underline"
                >
                  Order on WhatsApp →
                </a>
              ) : (
                <Link
                  href="/contact#bulk"
                  className="font-medium underline-offset-4 hover:text-ink hover:underline"
                >
                  Request GST Quote →
                </Link>
              )}

              {bagCount > 0 && (
                <Link
                  href="/cart"
                  className="font-semibold text-ink underline-offset-4 hover:text-copper hover:underline tabular-nums"
                >
                  View Bag ({bagCount}) →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
