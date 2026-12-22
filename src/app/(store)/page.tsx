import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { Reveal } from '@/components/motion/Reveal';
import { BulkQuoteDesk } from '@/components/store/BulkQuoteDesk';
import { DisplayPrice, DisplayPriceRange } from '@/components/store/DisplayCurrencyContext';
import { FlagshipProductsSection } from '@/components/store/FlagshipProductsSection';
import { HeroSwatchSelector } from '@/components/store/HeroSwatchSelector';
import { SpacesGallerySection } from '@/components/store/SpacesGallerySection';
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
      <HeroSwatchSelector />

      {/* Sliding content curtain lifts smoothly over the pinned Hero image */}
      <div className="relative z-10 bg-white shadow-[0_-24px_60px_rgba(14,14,16,0.36)]">
        {/* 2. Sleek Inline Editorial Trust Ribbon (balanced 2-tier 2x2 grid on mobile) */}
        <section aria-label="Manufacturer verification" className="border-b border-line bg-surface">
          <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-x-4 gap-y-2.5 px-4 py-3 text-[11.5px] leading-snug text-muted sm:px-8 sm:text-[12.5px] lg:flex lg:min-h-[50px] lg:items-center lg:justify-between lg:gap-x-5">
            <span>
              <strong className="block font-display font-bold text-ink sm:inline">
                48-Hr Dispatch
              </strong>{' '}
              <span className="hidden sm:inline">from </span>Kanpur
            </span>
            <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
            <span>
              <strong className="block font-display font-bold text-ink sm:inline">
                On-Site Spray
              </strong>{' '}
              Zero dismantling
            </span>
            <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
            <span>
              <strong className="block font-display font-bold text-ink sm:inline">100% GST</strong>{' '}
              HSN invoices
            </span>
            <span className="hidden h-3.5 w-px bg-[#D7D3CA] lg:inline-block" aria-hidden="true" />
            <span>
              <strong className="block font-display font-bold text-ink sm:inline">
                Factory Direct
              </strong>{' '}
              <span className="font-medium text-ink tabular-nums">
                <DisplayPriceRange minPaise={49900} maxPaise={1199900} />
              </span>
            </span>
          </div>
        </section>

        {/* 3. Full-Bleed Architectural Finish Poster Cards (2x2 on mobile!) */}
        <section
          id="finishes"
          className="scroll-mt-[104px] border-b border-line bg-white py-11 sm:py-16 lg:scroll-mt-[126px]"
        >
          <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
            <Reveal className="mb-7 text-center sm:mb-9">
              <h2 className="font-display text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[42px]">
                Explore Our Finish Ranges
              </h2>
              <div className="mx-auto mt-3 mb-2.5 h-[2px] w-11 bg-brass" aria-hidden="true" />
              <p className="text-[14px] text-muted text-balance sm:text-[15.5px]">
                Four coating families made at our Kanpur plant.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-3 sm:gap-4.5 lg:grid-cols-4">
              {FINISH_FAMILY_CARDS.map((card, idx) => (
                <Reveal key={card.slug} delayMs={idx * 70}>
                  <Link
                    href={`/collections/${card.slug}`}
                    className="card-lux group relative block h-[245px] overflow-hidden rounded-[3px] bg-navy-deep ring-1 ring-black/8 sm:h-[340px] lg:h-[425px]"
                  >
                    <StoreImage
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      objectPosition={card.slug === 'pvd-glossy' ? '50% 15%' : '50% 45%'}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10,16,24,0) 0%, rgba(10,16,24,0) 52%, rgba(10,16,24,0.40) 74%, rgba(10,16,24,0.78) 100%)',
                      }}
                    />
                    <div
                      className="absolute inset-x-3 bottom-3 z-[2] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:inset-x-5.5 sm:bottom-5.5"
                      style={{ textShadow: '0 1px 10px rgba(0,0,0,0.45)' }}
                    >
                      <h3 className="font-display text-[17px] leading-[1.15] font-bold tracking-[-0.02em] sm:text-[23px] lg:text-[25px]">
                        {card.title}
                      </h3>
                      <p className="mt-1 mb-2.5 text-[11px] leading-snug text-white/95 tabular-nums sm:mt-1.5 sm:mb-4 sm:text-[13px] xl:text-[13.5px]">
                        <span>{card.shadeSummary}</span>
                        <span className="hidden xl:inline"> · </span>
                        <span className="block whitespace-nowrap xl:inline">
                          <DisplayPrice paise={card.startingPricePaise} prefix="From " />
                        </span>
                      </p>
                      <span className="btn-lux btn-lux-light inline-block rounded-[2px] bg-white px-3 py-1.5 text-[10px] font-bold tracking-[0.06em] text-ink uppercase shadow-sm group-hover:bg-copper group-hover:text-white sm:px-4.5 sm:py-2.5 sm:text-[11.5px]">
                        View Shades →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 flex flex-col items-center justify-center gap-x-2 gap-y-0.5 text-center text-[13px] text-muted sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-y-1 sm:text-[13.5px]">
              <span>Also available:</span>
              {COMPANION_CATEGORIES.map((item, idx) => (
                <span key={item.slug} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                  )}
                  <Link
                    href={`/collections/${item.slug}`}
                    className="inline-flex min-h-[34px] items-center border-b border-[#CFCBC2] font-semibold text-ink hover:border-copper hover:text-copper"
                  >
                    {item.title} (<DisplayPrice paise={item.startingPricePaise} prefix="from " />)
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Real-Photo 2-Column Editorial Why Choose Gatimaan */}
        <section
          id="why-us"
          className="scroll-mt-[104px] border-b border-line bg-surface py-12 lg:scroll-mt-[126px] lg:py-[76px]"
        >
          <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-7 px-4 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14">
            <Reveal>
              <div className="group overflow-hidden rounded-[3px] bg-navy-deep">
                <div className="relative h-[230px] overflow-hidden sm:h-[340px] lg:h-[500px]">
                  <StoreImage
                    src="/preview/why-plant-hq.webp"
                    alt="Architectural fluted metal panel and gold staircase handrail finished on site"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    objectPosition="82% 50%"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-2 bg-navy-deep px-4 py-3.5 text-[11.5px] text-[#E6E4DF] sm:flex-row sm:gap-3 sm:px-5.5 sm:py-4.5 sm:text-[12px]">
                  <div>
                    <strong className="mb-0.5 block font-display text-[12.5px] font-bold text-white">
                      {BRAND_CONFIG.name} · Kanpur Plant
                    </strong>
                    Araji No-142B, Jarauli Phase 1, Kanpur Nagar, UP&nbsp;208021
                  </div>
                  <div className="shrink-0 text-[11.5px] text-copper-soft sm:text-right tabular-nums">
                    <a href={`tel:${BRAND_CONFIG.phoneE164}`} className="hover:text-white">
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${BRAND_CONFIG.supportEmail}`}
                      className="mt-0.5 block text-[11px] text-[#B9B6AE] hover:text-white"
                    >
                      {BRAND_CONFIG.supportEmail}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <h2 className="font-display text-[28px] leading-[1.12] font-bold tracking-[-0.028em] text-ink sm:text-[38px]">
                Why Choose Gatimaan
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted sm:mt-2.5 sm:text-[15.5px]">
                Formulated, packed, and dispatched directly from our Kanpur facility. Built for
                fabricators, architects, and homeowners who need real results on site.
              </p>

              <div className="mt-5 border-t border-[#DCD8D0] sm:mt-7">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <Reveal key={item.title} delayMs={100 + idx * 55}>
                    <div className="grid grid-cols-[18px_1fr] items-start gap-3 border-b border-[#DCD8D0] py-3.5 transition-colors hover:bg-black/[0.015] sm:grid-cols-[22px_1fr] sm:py-4.5">
                      <span
                        className="mt-1.5 h-2.5 w-2.5 rounded-[1px] bg-brass"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-[15.5px] leading-snug font-bold text-ink sm:text-[16.5px]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Link
                href="/#how-it-works"
                className="mt-4 inline-flex min-h-[44px] items-center border-b-[1.5px] border-navy text-[13.5px] font-semibold text-navy transition-colors hover:border-copper hover:text-copper sm:mt-6 sm:min-h-0 sm:pb-0.5"
              >
                See how it works in 3 steps →
              </Link>
            </Reveal>
          </div>
        </section>

        <FlagshipProductsSection />
        <SpacesGallerySection />
        <BulkQuoteDesk />

        {/* 8. Bonded in Three Steps */}
        <section
          id="how-it-works"
          className="scroll-mt-[104px] border-b border-line bg-white py-12 lg:scroll-mt-[126px] lg:py-16"
        >
          <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
            <Reveal className="mb-6 text-center sm:mb-8">
              <h2 className="font-display text-[28px] font-light tracking-[-0.025em] text-ink text-balance sm:text-[34px]">
                Bonded in <strong className="font-bold">Three Steps</strong>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:gap-7.5 md:grid-cols-3">
              {APPLICATION_STEPS.map((step, idx) => (
                <Reveal key={step.num} delayMs={idx * 80}>
                  <div className="border-t-2 border-navy pt-3.5 transition-colors hover:border-brass sm:pt-4">
                    <p className="mb-1 text-[11px] font-medium text-copper tabular-nums sm:mb-1.5">
                      {step.num}
                    </p>
                    <h3 className="mb-1 font-display text-[16.5px] font-semibold text-ink sm:mb-1.5 sm:text-[17px]">
                      {step.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
