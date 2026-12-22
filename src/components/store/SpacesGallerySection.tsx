import { StoreImage } from '@/components/media/StoreImage';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayPriceRange } from '@/components/store/DisplayCurrencyContext';

export function SpacesGallerySection() {
  return (
    <section className="bg-surface py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <Reveal className="mb-7 text-center sm:mb-10">
          <h2 className="font-display text-[28px] font-light tracking-[-0.025em] text-ink text-balance sm:text-[34px]">
            Where <strong className="font-bold">Steel Coat</strong> Transforms Spaces
          </h2>
          <p className="mt-1.5 text-[13.5px] text-muted text-balance sm:mt-2 sm:text-[14px]">
            Built for Indian hotel facades, luxury residences, hardware studios, and automotive
            detailing workshops.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="group relative min-h-[280px] overflow-hidden bg-[#231D1A] sm:min-h-[380px] lg:min-h-[490px]">
              <StoreImage
                src="/preview/space-lobby-hq.webp"
                alt="Hotel lobby PVD Rose Gold and Sunlight Gold metalwork"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,12,16,0.08) 18%, rgba(10,12,16,0.74) 54%, rgba(10,12,16,0.94) 100%)',
                }}
              />
              <div
                className="absolute inset-x-5 bottom-5 z-[2] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:inset-x-7.5 sm:bottom-7"
                style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
              >
                <span className="text-[11px] font-semibold tracking-[0.04em] text-copper-soft">
                  Hotels &amp; Lobbies
                </span>
                <h3 className="mt-1 font-display text-[21px] leading-tight font-semibold sm:mt-1.5 sm:text-[26px]">
                  On-Site PVD Finish Across Railings, Screens &amp; Lifts
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-[12.5px] text-[#F0ECE8] sm:mt-2 sm:text-[13px]">
                  Transform installed SS 202/304/316 lobby frames and travertine staircase handrails
                  in Rose Gold, Sunlight Gold, and Matte Black without removing welded metal.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1 lg:grid-rows-2">
            <Reveal delayMs={80}>
              <div className="group relative min-h-[210px] overflow-hidden bg-[#1A191D] sm:min-h-[233px]">
                <StoreImage
                  src="/preview/space-hardware-hq.webp"
                  alt="Brushed and mirror PVD gold stainless steel handles and bars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,12,16,0.08) 20%, rgba(10,12,16,0.70) 60%, rgba(10,12,16,0.92) 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-5 bottom-4.5 z-[2] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:inset-x-5.5 sm:bottom-5"
                  style={{ textShadow: '0 1px 8px rgba(0,0,0,0.55)' }}
                >
                  <span className="text-[11px] font-semibold tracking-[0.04em] text-copper-soft">
                    Door Hardware
                  </span>
                  <h3 className="mt-1 font-display text-[18px] font-semibold sm:text-[19px]">
                    Tubes, Handles &amp; Brass Matte Kits
                  </h3>
                  <p className="mt-1 text-[11.5px] text-[#F0ECE8]">
                    Available in 1 Ltr twin packs and 5-bottle Brushed Antique Gold kits.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="group relative min-h-[210px] overflow-hidden bg-[#1A191D] sm:min-h-[233px]">
                <StoreImage
                  src="/preview/space-auto-hq.webp"
                  alt="High gloss automotive clear finish and surface care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,12,16,0.08) 20%, rgba(10,12,16,0.70) 60%, rgba(10,12,16,0.92) 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-5 bottom-4.5 z-[2] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:inset-x-5.5 sm:bottom-5"
                  style={{ textShadow: '0 1px 8px rgba(0,0,0,0.55)' }}
                >
                  <span className="text-[11px] font-semibold tracking-[0.04em] text-copper-soft">
                    Glossic™ Care · <DisplayPriceRange minPaise={49900} maxPaise={65000} />
                  </span>
                  <h3 className="mt-1 font-display text-[18px] font-semibold sm:text-[19px]">
                    Automotive Chrome, Trim &amp; Body Polish
                  </h3>
                  <p className="mt-1 text-[11.5px] text-[#F0ECE8]">
                    Streak-free UV &amp; fingerprint protection for bikes, cars, and chrome.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
