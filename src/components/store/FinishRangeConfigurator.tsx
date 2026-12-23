'use client';

import { useEffect, useRef, useState } from 'react';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { FinishBuyActions } from '@/components/store/FinishBuyActions';
import { FinishSampleGallery } from '@/components/store/FinishSampleGallery';
import { FinishShadePicker } from '@/components/store/FinishShadePicker';
import { FinishStickyMobileBar } from '@/components/store/FinishStickyMobileBar';
import { BRAND_CONFIG } from '@/config/brand';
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
  const [ctaScrolledPast, setCtaScrolledPast] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const ctaBlockRef = useRef<HTMLDivElement>(null);
  const showStickyMobile = ctaScrolledPast && !footerInView;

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
  const formattedLineTotal = lineTotalPaise !== null ? formatPaise(lineTotalPaise) : null;
  const isLargePalette = rangeConfig.shades.length > 12;

  const formattedUnit = unitPricePaise !== null ? formatPaise(unitPricePaise) : null;
  const priceMatch = formattedUnit?.match(/^([^\d]+?)\s*(\d[\d,.\s]*)$/);
  const unitCurrency = priceMatch?.[1]?.trim() ?? '';
  const unitAmount = priceMatch?.[2]?.trim() ?? formattedUnit;
  const currencyGapClass = unitCurrency.length > 1 ? 'gap-1' : 'gap-0.5';

  const waText =
    formattedLineTotal !== null
      ? `Hi ${BRAND_CONFIG.name}, I would like to order ${quantity}x ${rangeConfig.seriesBadge} ${activeShade.code} (${activeShade.name}) — ${activePack.label} (${formattedLineTotal}) with GST invoice.`
      : `Hi ${BRAND_CONFIG.name}, please share Kanpur factory rate and lead time for ${quantity}x ${rangeConfig.seriesBadge} ${activeShade.code} (${activeShade.name}) — ${activePack.label}.`;
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(waText)}`;

  useEffect(() => {
    const el = ctaBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const ctaObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setCtaScrolledPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 },
    );
    ctaObserver.observe(el);

    const footerEl = document.querySelector('footer');
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setFooterInView(entry.isIntersecting);
        },
        { threshold: 0.05 },
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      ctaObserver.disconnect();
      footerObserver?.disconnect();
    };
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

        <div className="flex flex-col bg-white">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] text-copper uppercase sm:text-[11px]">
              {rangeConfig.seriesBadge}
            </p>
            <span className="hidden rounded-[2px] border border-line bg-surface px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.08em] text-ink tabular-nums sm:inline-flex">
              {activeShade.code}
            </span>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-3 sm:mt-1.5 sm:block">
            <h1 className="font-display text-[25px] leading-[1.12] font-bold tracking-[-0.025em] text-ink sm:text-[32px]">
              {activeShade.name}
            </h1>
            {unitAmount ? (
              <div
                className={`flex shrink-0 items-baseline font-sans sm:hidden ${currencyGapClass}`}
              >
                <span className="-translate-y-px text-xs font-medium text-muted">
                  {unitCurrency}
                </span>
                <span className="text-[18px] font-medium tracking-tight text-ink tabular-nums">
                  {unitAmount}
                </span>
              </div>
            ) : (
              <span className="shrink-0 text-xs font-semibold text-copper uppercase sm:hidden">
                Quote
              </span>
            )}
          </div>

          <div className="mt-2 hidden flex-wrap items-center gap-2.5 sm:flex">
            {unitAmount ? (
              <div className={`flex items-baseline font-sans ${currencyGapClass}`}>
                <span className="-translate-y-0.5 text-[13px] font-medium text-muted">
                  {unitCurrency}
                </span>
                <span className="text-[21px] leading-none font-medium tracking-tight text-ink tabular-nums">
                  {unitAmount}
                </span>
              </div>
            ) : (
              <span className="font-sans text-base font-medium text-ink">Quote on Request</span>
            )}
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <span className="text-xs text-muted">
              {unitAmount && !activePack.note.toLowerCase().includes('gst')
                ? `${activePack.note} · GST incl.`
                : activePack.note}
            </span>
          </div>

          <p className="mt-1.5 text-[12.5px] leading-snug text-muted sm:mt-2 sm:text-[13.5px]">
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

          <FinishBuyActions
            packOptions={rangeConfig.packOptions}
            activePack={activePack}
            quantity={quantity}
            lineTotalPaise={lineTotalPaise}
            formattedLineTotal={formattedLineTotal}
            isJustAdded={isJustAdded}
            waHref={waHref}
            bagCount={bagCount}
            ctaBlockRef={ctaBlockRef}
            onSelectPack={setSelectedPackId}
            onChangeQuantity={setQuantity}
            onAddToBag={handleAddToBag}
          />
        </div>
      </div>

      {showStickyMobile && formattedLineTotal !== null && (
        <FinishStickyMobileBar
          family={family}
          activeShade={activeShade}
          activePack={activePack}
          formattedTotal={formattedLineTotal}
          isJustAdded={isJustAdded}
          onAddToBag={handleAddToBag}
        />
      )}
    </section>
  );
}
