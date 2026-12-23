'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { FinishSampleGallery } from '@/components/store/FinishSampleGallery';
import { FinishShadePicker } from '@/components/store/FinishShadePicker';
import { FinishStickyMobileBar } from '@/components/store/FinishStickyMobileBar';
import { BRAND_CONFIG } from '@/config/brand';
import { COMMERCE_CONFIG } from '@/config/commerce';
import { useCartStore } from '@/features/cart/store';
import {
  FINISH_RANGE_CONFIGS,
  makeFinishCartVariantId,
  type FinishFamilyKind,
} from '@/features/catalog/showcase';

export function FinishRangeConfigurator({ family }: { readonly family: FinishFamilyKind }) {
  const rangeConfig = FINISH_RANGE_CONFIGS[family];
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const bagCount = useCartStore((s) => s.lines.reduce((acc, l) => acc + l.quantity, 0));

  const [selectedCode, setSelectedCode] = useState<string>(rangeConfig.shades[0]!.code);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(
    rangeConfig.gallerySamples[0]!.id,
  );
  const [selectedPackId, setSelectedPackId] = useState(rangeConfig.packOptions[0]!.id);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedKey, setAddedKey] = useState<string | null>(null);
  const [showStickyMobile, setShowStickyMobile] = useState(false);
  const ctaBlockRef = useRef<HTMLDivElement>(null);

  const activeShade =
    rangeConfig.shades.find((s) => s.code === selectedCode) ?? rangeConfig.shades[0]!;
  const previewShade =
    (hoveredCode ? rangeConfig.shades.find((s) => s.code === hoveredCode) : null) ?? activeShade;
  const activeSample =
    rangeConfig.gallerySamples.find((img) => img.id === selectedSampleId) ??
    rangeConfig.gallerySamples[0]!;
  const activePack =
    rangeConfig.packOptions.find((p) => p.id === selectedPackId) ?? rangeConfig.packOptions[0]!;
  const currentVariantKey = makeFinishCartVariantId(family, activeShade.code, activePack.id);
  const isJustAdded = addedKey === currentVariantKey;

  const unitPricePaise = activePack.pricePaise;
  const lineTotalPaise = unitPricePaise !== null ? unitPricePaise * quantity : null;
  const isLargePalette = rangeConfig.shades.length > 12;

  const waText =
    lineTotalPaise !== null
      ? `Hi ${BRAND_CONFIG.name}, I would like to order ${quantity}x ${rangeConfig.seriesBadge} ${activeShade.code} (${activeShade.name}) — ${activePack.label} (${formatPaise(lineTotalPaise)}) with GST invoice.`
      : `Hi ${BRAND_CONFIG.name}, please share Kanpur factory rate and lead time for ${quantity}x ${rangeConfig.seriesBadge} ${activeShade.code} (${activeShade.name}) — ${activePack.label}.`;
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(waText)}`;

  useEffect(() => {
    const el = ctaBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setShowStickyMobile(scrolledPast);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
    <section aria-label={`${rangeConfig.seriesBadge} product details`} className="mt-3 sm:mt-6">
      <div className="grid grid-cols-1 items-start gap-5 sm:gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
        <FinishSampleGallery
          samples={rangeConfig.gallerySamples}
          activeSample={activeSample}
          previewShade={previewShade}
          isLargePalette={isLargePalette}
          onSelectSample={setSelectedSampleId}
        />

        {/* RIGHT: Mobile-First & Architectural Buy Box */}
        <div className="flex flex-col bg-white">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] text-copper uppercase sm:text-[11px]">
              {rangeConfig.seriesBadge}
            </p>
            <span className="rounded-[2px] border border-line bg-surface px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.08em] text-ink tabular-nums">
              {activeShade.code}
            </span>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-3 sm:mt-1.5 sm:block">
            <h1 className="font-display text-[24px] leading-[1.15] font-bold tracking-[-0.025em] text-ink sm:text-[34px]">
              {activeShade.name}
            </h1>
            <p className="shrink-0 font-display text-[20px] leading-none font-bold text-ink tabular-nums sm:hidden">
              {unitPricePaise !== null ? formatPaise(unitPricePaise) : 'Quote'}
            </p>
          </div>

          <div className="mt-2.5 hidden flex-wrap items-baseline gap-2.5 sm:flex">
            <p className="font-display text-2xl leading-none font-bold text-ink tabular-nums sm:text-[26px]">
              {unitPricePaise !== null ? formatPaise(unitPricePaise) : 'Quote on Request'}
            </p>
            {unitPricePaise !== null && (
              <span className="text-xs text-muted">{activePack.note}</span>
            )}
          </div>

          <p className="mt-1.5 text-[12.5px] leading-snug text-muted sm:mt-2.5 sm:text-[13.5px]">
            {activeShade.summary}
          </p>

          <FinishShadePicker
            family={family}
            radioLabel={rangeConfig.radioLabel}
            shades={rangeConfig.shades}
            activeShade={activeShade}
            previewShade={previewShade}
            hoveredCode={hoveredCode}
            isLargePalette={isLargePalette}
            onSelect={setSelectedCode}
            onHover={setHoveredCode}
          />

          {/* Pack Size Radio Pills */}
          <div className="mt-3.5 sm:mt-4">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold tracking-[0.08em] text-muted uppercase">
                Pack Size
              </span>
              <span className="text-[11px] text-muted sm:hidden">{activePack.note}</span>
            </div>
            <div role="radiogroup" aria-label="Pack size" className="mt-2 grid grid-cols-3 gap-2.5">
              {rangeConfig.packOptions.map((pack) => {
                const on = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`h-10 cursor-pointer rounded-[2px] border px-3 text-xs font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      on
                        ? 'border-ink bg-surface text-ink shadow-[inset_0_0_0_0.5px_#141416]'
                        : 'border-[#DDD9D0] bg-white text-muted hover:-translate-y-px hover:border-ink hover:bg-surface hover:text-ink hover:shadow-[0_4px_10px_rgba(14,14,16,0.06)]'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Priority Actions */}
          <div ref={ctaBlockRef} className="mt-4">
            <div className="flex items-stretch gap-2.5">
              <div
                aria-label="Quantity"
                className="inline-flex h-12 shrink-0 items-center overflow-hidden rounded-[2px] border border-[#DDD9D0] bg-white"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= COMMERCE_CONFIG.minCartQty}
                  onClick={() => setQuantity((q) => Math.max(COMMERCE_CONFIG.minCartQty, q - 1))}
                  className="h-full w-10 cursor-pointer text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper active:bg-line/50 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-bold text-ink tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= COMMERCE_CONFIG.maxCartQty}
                  onClick={() => setQuantity((q) => Math.min(COMMERCE_CONFIG.maxCartQty, q + 1))}
                  className="h-full w-10 cursor-pointer text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper active:bg-line/50 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink"
                >
                  +
                </button>
              </div>

              {lineTotalPaise !== null ? (
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="btn-lux flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-copper px-6 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
                >
                  {isJustAdded
                    ? 'Added to Bag ✓'
                    : quantity > 1
                      ? `Add to Bag — ${formatPaise(lineTotalPaise)}`
                      : 'Add to Bag'}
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

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              {lineTotalPaise !== null ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-2 inline-flex items-center gap-1 rounded-[2px] px-2 py-1 font-medium text-[#1F5136] transition-colors duration-150 hover:bg-[#EAF5EE]"
                >
                  <span>Order on WhatsApp</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              ) : (
                <Link
                  href="/contact#bulk"
                  className="group -mx-2 inline-flex items-center gap-1 rounded-[2px] px-2 py-1 font-medium text-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
                >
                  <span>Request GST Quote</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              )}

              {bagCount > 0 && (
                <Link
                  href="/cart"
                  className="group -mx-2 inline-flex items-center gap-1 rounded-[2px] px-2 py-1 font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper tabular-nums"
                >
                  <span>View Bag ({bagCount})</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {showStickyMobile && lineTotalPaise !== null && (
        <FinishStickyMobileBar
          family={family}
          activeShade={activeShade}
          activePack={activePack}
          formattedTotal={formatPaise(lineTotalPaise)}
          isJustAdded={isJustAdded}
          onAddToBag={handleAddToBag}
        />
      )}
    </section>
  );
}
