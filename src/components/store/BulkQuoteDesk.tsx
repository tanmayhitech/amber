'use client';

import { useState } from 'react';
import { StoreImage } from '@/components/media/StoreImage';
import { Reveal } from '@/components/motion/Reveal';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { BRAND_CONFIG } from '@/config/brand';

const BULK_SHADES = [
  'PVD Rose Gold (GI02)',
  'PVD Sunlight Gold (GI01)',
  'PVD Copper (GI04)',
  'SS Matte Black (GI17)',
] as const;

const BULK_VOLUMES = [
  {
    label: '5 Ltr Commercial (2 pcs/pack)',
    value: '5 Ltr',
    pricePaise: 1199900,
    weightNote: '2 Cans / Pack · 5.1 kg Ship Weight',
  },
  {
    label: '1 Ltr Project Pack (2 pcs/pack)',
    value: '1 Ltr',
    pricePaise: 289900,
    weightNote: '2 Bottles / Pack · 1.1 kg Ship Weight',
  },
  {
    label: '500 ml Trial Pack (2 pcs/pack)',
    value: '500 ml',
    pricePaise: 174900,
    weightNote: '2 Bottles / Pack · 0.6 kg Ship Weight',
  },
] as const;

export function BulkQuoteDesk() {
  const { formatPaise } = useDisplayCurrency();
  const [shade, setShade] = useState<string>(BULK_SHADES[0]);
  const [volumeValue, setVolumeValue] = useState<string>(BULK_VOLUMES[0].value);

  const selectedVol = BULK_VOLUMES.find((v) => v.value === volumeValue) ?? BULK_VOLUMES[0];
  const displayPrice = formatPaise(selectedVol.pricePaise);
  const waMessage = `Hi ${BRAND_CONFIG.name}, please share a GST quote for ${shade} - ${selectedVol.value} (${displayPrice}) with Clear Lock (GI05).`;
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section
      id="bulk-trade"
      className="relative scroll-mt-[104px] overflow-hidden bg-navy-deep py-12 text-white lg:scroll-mt-[126px] lg:py-[76px]"
    >
      <StoreImage
        src="/preview/bulk-bg-hq.webp"
        alt="Brushed silver steel transitioning into mirror PVD gold"
        fill
        sizes="100vw"
        className="object-cover opacity-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(14,14,16,0.94) 0%, rgba(14,14,16,0.56) 52%, rgba(14,14,16,0.22) 100%)',
        }}
      />

      <div className="relative z-[2] mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-11">
        <Reveal>
          <p className="mb-2 text-[12px] font-medium text-copper-soft">5 Ltr Bulk Orders</p>
          <h2 className="font-display text-[30px] leading-[1.15] font-light sm:text-[38px]">
            Transform Bare Steel
            <br />
            in <strong className="font-bold text-white">15 Minutes on Site.</strong>
          </h2>
          <p className="mt-3 max-w-[48ch] text-[14px] leading-relaxed text-[#DFDDD7] sm:text-[14.5px]">
            Need commercial{' '}
            <strong className="font-semibold text-white">
              5 Ltr Packs ({formatPaise(1199900)})
            </strong>{' '}
            or recurring workshop supply? Select your shade and pack volume to send a pre-filled GST
            quote request straight to our Kanpur plant.
          </p>
          <p className="mt-4 text-[13px] text-[#D8D5CF]">
            Looking for a regional dealership?{' '}
            <a
              href={`tel:${BRAND_CONFIG.phoneE164}`}
              className="inline-block border-b border-copper-soft/55 pb-0.5 font-medium whitespace-nowrap text-copper-soft hover:text-white"
            >
              Call {BRAND_CONFIG.phoneDisplay}
            </a>
          </p>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="border-t-[3px] border-brass bg-white p-5 text-ink shadow-[0_24px_52px_rgba(0,0,0,0.45)] sm:p-7">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
              <strong className="font-display text-[16px] font-bold">
                5 Ltr Bulk &amp; GST Quote Desk
              </strong>
              <span className="text-[10.5px] font-medium whitespace-nowrap text-ink tabular-nums">
                Trade Direct · {BRAND_CONFIG.phoneDisplay}
              </span>
            </div>

            <div className="mb-3.5 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bulk-shade"
                  className="mb-1 block text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase"
                >
                  Selected Shade (SKU)
                </label>
                <select
                  id="bulk-shade"
                  value={shade}
                  onChange={(e) => setShade(e.target.value)}
                  className="min-h-[44px] w-full border border-[#D4D0C7] bg-white px-2.5 py-2 text-[12.5px] font-medium text-ink lg:min-h-[38px] lg:text-[12px]"
                >
                  {BULK_SHADES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="bulk-vol"
                  className="mb-1 block text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase"
                >
                  Pack Volume
                </label>
                <select
                  id="bulk-vol"
                  value={volumeValue}
                  onChange={(e) => setVolumeValue(e.target.value)}
                  className="min-h-[44px] w-full border border-[#D4D0C7] bg-white px-2.5 py-2 text-[12.5px] font-medium text-ink lg:min-h-[38px] lg:text-[12px]"
                >
                  {BULK_VOLUMES.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-3.5 grid gap-2.5 text-[12px] sm:grid-cols-2 sm:gap-3">
              <div className="border-l-2 border-brass bg-surface px-3 py-2">
                <span className="block text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                  Included Companion
                </span>
                <span className="font-medium text-ink">+ Anti-Scratch Clear Lock (GI05)</span>
              </div>
              <div className="border-l-2 border-ink bg-surface px-3 py-2">
                <span className="block text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                  Invoice Type
                </span>
                <span className="font-medium text-ink">B2B GST Tax Invoice</span>
              </div>
            </div>

            <div className="mb-3.5 flex items-center justify-between gap-3 border border-line bg-surface px-3.5 py-3">
              <div className="min-w-0">
                <span className="block text-[11px] leading-snug text-muted">
                  Factory Direct · 48-Hr Kanpur Dispatch
                </span>
                <span className="text-[11px] font-semibold text-copper">
                  {selectedVol.weightNote}
                </span>
              </div>
              <strong className="shrink-0 text-[18px] font-bold text-ink tabular-nums sm:text-[16px]">
                {displayPrice}
              </strong>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux flex min-h-[46px] w-full items-center justify-center bg-navy px-4 py-3 text-center text-[11.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-[12px]"
            >
              <span className="sm:hidden">Send Quote on WhatsApp →</span>
              <span className="hidden sm:inline">Send Pre-Filled Quote on WhatsApp →</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
