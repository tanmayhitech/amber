import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { BulkQuoteDesk } from '@/components/store/BulkQuoteDesk';
import { DisplayPrice, DisplayPriceRange } from '@/components/store/DisplayCurrencyContext';
import { FlagshipProductsSection } from '@/components/store/FlagshipProductsSection';
import { HeroSwatchSelector } from '@/components/store/HeroSwatchSelector';
import { BRAND_CONFIG } from '@/config/brand';
import {
  APPLICATION_STEPS,
  COMPANION_CATEGORIES,
  FINISH_FAMILY_CARDS,
  WHY_CHOOSE_ITEMS,
} from '@/features/catalog/showcase';

export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      {/* 1. Locked Hero C1 — Real Steel-to-Gold Photography + S1 White Pill */}
      <HeroSwatchSelector />

      {/* 2. Sleek Inline Editorial Trust Ribbon */}
      <section aria-label="Manufacturer verification" className="border-b border-line bg-[#F4F6F8]">
        <div className="mx-auto flex min-h-[50px] max-w-[1260px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3 text-[12.5px] text-[#4A5664] sm:px-8">
          <span>
            <strong className="font-display font-bold text-navy">48-Hr Dispatch</strong> from Kanpur
          </span>
          <span className="hidden h-3.5 w-px bg-[#D0D8E2] md:inline-block" aria-hidden="true" />
          <span>
            <strong className="font-display font-bold text-navy">On-Site Spray</strong> Zero
            dismantling
          </span>
          <span className="hidden h-3.5 w-px bg-[#D0D8E2] md:inline-block" aria-hidden="true" />
          <span>
            <strong className="font-display font-bold text-navy">100% GST</strong> HSN tax invoices
          </span>
          <span className="hidden h-3.5 w-px bg-[#D0D8E2] md:inline-block" aria-hidden="true" />
          <span>
            <strong className="font-display font-bold text-navy">Factory Direct</strong>{' '}
            <span className="font-medium text-navy tabular-nums">
              <DisplayPriceRange minPaise={49900} maxPaise={1199900} />
            </span>
          </span>
        </div>
      </section>

      {/* 3. Full-Bleed Dark Photo Poster Cards */}
      <section id="finishes" className="border-b border-line bg-white py-16">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="mb-9 text-center">
            <h2 className="font-display text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0F1A26] sm:text-[42px]">
              Explore Our Finish Ranges
            </h2>
            <div className="mx-auto mt-3.5 mb-3 h-[2px] w-11 bg-copper" aria-hidden="true" />
            <p className="text-[15.5px] text-[#556372]">
              Four coating families made at our Kanpur plant.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {FINISH_FAMILY_CARDS.map((card) => (
              <Link
                key={card.slug}
                href={`/collections/${card.slug}`}
                className="group relative block h-[360px] overflow-hidden rounded-[3px] bg-[#161D24] ring-1 ring-black/8 transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(16,35,54,0.16)] lg:h-[425px]"
              >
                <StoreImage
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  objectPosition={card.slug === 'pvd-glossy' ? '50% 15%' : '50% 45%'}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,16,24,0) 0%, rgba(10,16,24,0) 56%, rgba(10,16,24,0.36) 76%, rgba(10,16,24,0.72) 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-5.5 bottom-5.5 z-[2] text-white"
                  style={{ textShadow: '0 1px 10px rgba(0,0,0,0.45)' }}
                >
                  <h3 className="font-display text-[25px] leading-[1.15] font-bold tracking-[-0.02em]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 mb-4 text-[13.5px] text-white/95 tabular-nums">
                    {card.shadeSummary} · From <DisplayPrice paise={card.startingPricePaise} />
                  </p>
                  <span className="inline-block rounded-[2px] bg-white px-4.5 py-2.5 text-[11.5px] font-bold tracking-[0.06em] text-[#101A24] uppercase shadow-sm transition-colors group-hover:bg-copper group-hover:text-white">
                    View Shades →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-[13.5px] text-[#556372]">
            Also available:{' '}
            {COMPANION_CATEGORIES.map((item, idx) => (
              <span key={item.slug}>
                {idx > 0 && ' · '}
                <Link
                  href={`/collections/${item.slug}`}
                  className="border-b border-[#C5D0DC] pb-0.5 font-semibold text-navy hover:border-copper hover:text-copper"
                >
                  {item.title} (from <DisplayPrice paise={item.startingPricePaise} />)
                </Link>
              </span>
            ))}{' '}
            →
          </p>
        </div>
      </section>

      {/* 4. Real-Photo 2-Column Editorial Why Choose Gatimaan */}
      <section id="why-us" className="border-b border-line bg-surface py-[76px]">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14">
          <div className="overflow-hidden rounded-[3px] bg-[#101A24]">
            <div className="relative h-[340px] lg:h-[500px]">
              <StoreImage
                src="/preview/why-plant.webp"
                alt="Architectural fluted metal panel and gold staircase handrail finished on site"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                objectPosition="82% 50%"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start justify-between gap-3 bg-navy-deep px-5.5 py-4.5 text-[12px] text-[#DCE5EE] sm:flex-row">
              <div>
                <strong className="mb-0.5 block font-display text-[12.5px] font-bold text-white">
                  {BRAND_CONFIG.name} · Kanpur Plant
                </strong>
                Araji No-142B, Jarauli Phase 1, Kanpur Nagar, UP 208021
              </div>
              <div className="shrink-0 text-[11.5px] text-copper-soft sm:text-right tabular-nums">
                {BRAND_CONFIG.phoneDisplay}
                <span className="mt-0.5 block text-[11px] text-[#AEBCCA]">
                  {BRAND_CONFIG.supportEmail}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[34px] leading-[1.12] font-bold tracking-[-0.028em] text-[#0F1A26] sm:text-[38px]">
              Why Choose Gatimaan
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#52606F]">
              Formulated, packed, and dispatched directly from our Kanpur facility. Built for
              fabricators, architects, and homeowners who need real results on site.
            </p>

            <div className="mt-7 border-t border-[#D6DEE7]">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-[22px_1fr] items-start gap-3 border-b border-[#D6DEE7] py-4.5"
                >
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-[1px] bg-copper" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[16.5px] leading-snug font-bold text-[#101A24]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#556372]">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/#how-it-works"
              className="mt-6 inline-block border-b-[1.5px] border-navy pb-0.5 text-[13.5px] font-semibold text-navy hover:border-copper hover:text-copper"
            >
              See how it works in 3 steps →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Flagship Formulations Interactive Storefront Grid */}
      <FlagshipProductsSection />

      {/* 6. Where Steel Coat Transforms Spaces — Bento Photo Gallery */}
      <section className="bg-[#F4F1EC] py-[72px]">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-display text-[34px] font-light tracking-[-0.025em] text-ink">
              Where <strong className="font-bold">Steel Coat</strong> Transforms Spaces
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Built for Indian hotel facades, luxury residences, hardware studios, and automotive
              detailing workshops.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="relative min-h-[380px] overflow-hidden bg-[#231D1A] lg:min-h-[490px]">
              <StoreImage
                src="/preview/space-lobby.webp"
                alt="Hotel lobby PVD Rose Gold and Sunlight Gold metalwork"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,13,12,0.05) 35%, rgba(16,13,12,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-7.5 bottom-7 z-[2] text-white">
                <span className="text-[11px] font-medium text-copper-soft">
                  Hotels &amp; Lobbies
                </span>
                <h3 className="mt-1.5 font-display text-[26px] leading-tight font-semibold">
                  On-Site PVD Finish Across Railings, Screens &amp; Lifts
                </h3>
                <p className="mt-2 max-w-[52ch] text-[13px] text-[#EAE4DF]">
                  Transform installed SS 202/304/316 lobby frames and travertine staircase handrails
                  in Rose Gold, Sunlight Gold, and Matte Black without removing welded metal.
                </p>
              </div>
            </div>

            <div className="grid grid-rows-2 gap-6">
              <div className="relative min-h-[233px] overflow-hidden bg-[#1A191D]">
                <StoreImage
                  src="/preview/space-hardware.webp"
                  alt="Brushed and mirror PVD gold stainless steel handles and bars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,13,12,0.05) 30%, rgba(16,13,12,0.88) 100%)',
                  }}
                />
                <div className="absolute inset-x-5.5 bottom-5 z-[2] text-white">
                  <span className="text-[11px] font-medium text-copper-soft">Door Hardware</span>
                  <h3 className="mt-1 font-display text-[19px] font-semibold">
                    Tubes, Handles &amp; Brass Matte Kits
                  </h3>
                  <p className="mt-1 text-[11.5px] text-[#EAE4DF]">
                    Available in 1 Ltr twin packs and 5-bottle Brushed Antique Gold kits.
                  </p>
                </div>
              </div>

              <div className="relative min-h-[233px] overflow-hidden bg-[#1A191D]">
                <StoreImage
                  src="/preview/space-auto.webp"
                  alt="High gloss automotive clear finish and surface care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,13,12,0.05) 30%, rgba(16,13,12,0.88) 100%)',
                  }}
                />
                <div className="absolute inset-x-5.5 bottom-5 z-[2] text-white">
                  <span className="text-[11px] font-medium text-copper-soft">
                    Glossic™ Care · <DisplayPriceRange minPaise={49900} maxPaise={65000} />
                  </span>
                  <h3 className="mt-1 font-display text-[19px] font-semibold">
                    Automotive Chrome, Trim &amp; Body Polish
                  </h3>
                  <p className="mt-1 text-[11.5px] text-[#EAE4DF]">
                    Streak-free UV &amp; fingerprint protection for bikes, cars, and chrome.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 5 Ltr Bulk & GST Quote Desk */}
      <BulkQuoteDesk />

      {/* 8. Bonded in Three Steps */}
      <section id="how-it-works" className="border-b border-line bg-white py-16">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-[34px] font-light tracking-[-0.025em] text-ink">
              Bonded in <strong className="font-bold">Three Steps</strong>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-7.5 md:grid-cols-3">
            {APPLICATION_STEPS.map((step) => (
              <div key={step.num} className="border-t-2 border-navy pt-4">
                <p className="mb-1.5 text-[11px] font-medium text-copper tabular-nums">
                  {step.num}
                </p>
                <h3 className="mb-1.5 font-display text-[17px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
