import { StoreImage } from '@/components/media/StoreImage';
import { DisplayPriceRange } from '@/components/store/DisplayCurrencyContext';

export function SpacesGallerySection() {
  return (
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
              src="/preview/space-lobby-hq.webp"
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
              <span className="text-[11px] font-medium text-copper-soft">Hotels &amp; Lobbies</span>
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
                src="/preview/space-hardware-hq.webp"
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
                src="/preview/space-auto-hq.webp"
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
  );
}
