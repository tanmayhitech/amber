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
    <section aria-label="Steel Coat Antique Series configurator" className="mt-4 sm:mt-5">
      {/* Upper Balanced Studio Stage: Left Swatch Tray + Right Sample Preview */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
        {/* LEFT: Framed Studio Tray with 10 Brushed Metallic Circles */}
        <div className="flex flex-col justify-between rounded-[4px] border border-line/80 bg-surface px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.09em] text-muted uppercase">
            <span>Select Finish Shade</span>
            <span className="text-copper tabular-nums">10 Aged Tones</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Antique finish color circles"
            className="my-4 grid grid-cols-4 gap-x-2.5 gap-y-3.5 sm:my-5 sm:grid-cols-5 sm:gap-x-3 sm:gap-y-4.5"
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
                  className="group flex cursor-pointer flex-col items-center rounded-[4px] py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span
                    aria-hidden="true"
                    className={`h-11 w-11 rounded-full transition-all duration-200 group-hover:scale-[1.06] sm:h-[52px] sm:w-[52px] ${
                      selected
                        ? 'scale-[1.06] shadow-[0_8px_18px_rgba(14,14,16,0.22),inset_0_1px_2px_rgba(255,255,255,0.5)] ring-2 ring-ink ring-offset-3 ring-offset-surface'
                        : 'shadow-[0_4px_10px_rgba(14,14,16,0.14),inset_0_1px_2px_rgba(255,255,255,0.4)] ring-1 ring-black/15'
                    }`}
                    style={{ background: buildBrushedOrbStyle(shade) }}
                  />
                  <span
                    className={`mt-2 text-[11px] leading-tight transition-colors ${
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

          <p className="border-t border-line/80 pt-3 text-[11px] text-muted">
            Spray Application · Brushed Satin Depth · SS 202, 304 &amp; 316 Compatible
          </p>
        </div>

        {/* RIGHT: Live Finish-Toned Sample Image + 3 Sample Thumbnails */}
        <div className="flex flex-col justify-between gap-2.5">
          <div className="relative h-[220px] overflow-hidden rounded-[4px] bg-navy-deep ring-1 ring-black/10 sm:h-[268px]">
            <StoreImage
              src={activeSample.src}
              alt={activeSample.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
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

          <div className="grid grid-cols-3 gap-2.5">
            {SAMPLE_GALLERY.map((sample) => {
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`group relative h-14 cursor-pointer overflow-hidden rounded-[3px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[58px] ${
                    active ? 'ring-2 ring-ink' : 'opacity-72 ring-1 ring-black/12 hover:opacity-100'
                  }`}
                >
                  <StoreImage
                    src={sample.src}
                    alt={sample.label}
                    fill
                    sizes="180px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="sr-only">{sample.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lower Row: Shade Description (Left) + Pack Size, Price & Action Buttons (Right) */}
      <div className="mt-5 grid grid-cols-1 items-center gap-5 border-t border-line pt-4 sm:pt-5 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
            {activeShade.code} · {activeShade.name}
          </h1>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
            {activeShade.toneNote}. Direct on-site spray for rails, door handles &amp; hardware with
            48-hr Kanpur GST dispatch.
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
                    className={`h-9 cursor-pointer rounded-[2px] border px-3.5 text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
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

            <div className="text-right">
              <strong className="font-display text-2xl font-bold text-ink tabular-nums">
                {activePack.pricePaise !== null
                  ? formatPaise(activePack.pricePaise)
                  : 'Quote on Request'}
              </strong>
              <span className="block text-[10.5px] text-muted">{activePack.note}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activePack.pricePaise !== null ? (
              <button
                type="button"
                onClick={handleAddToBag}
                className="btn-lux flex h-11 min-w-[160px] flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {isJustAdded ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
            ) : (
              <Link
                href="/contact#bulk"
                className="btn-lux flex h-11 min-w-[160px] flex-1 items-center justify-center rounded-[2px] bg-navy-deep px-5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Request GST Quote →
              </Link>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux flex h-11 min-w-[160px] flex-1 items-center justify-center rounded-[2px] border border-ink bg-white px-5 text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Order on WhatsApp →
            </a>

            <Link
              href="/cart"
              className="inline-flex h-11 items-center px-2.5 text-xs font-semibold whitespace-nowrap text-ink underline-offset-4 hover:text-copper hover:underline tabular-nums"
            >
              {bagCount > 0 ? `View Bag (${bagCount}) →` : 'View Bag →'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
