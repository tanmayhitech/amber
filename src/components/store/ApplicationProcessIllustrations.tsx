import { StoreImage } from '@/components/media/StoreImage';
import { APPLICATION_STEPS } from '@/features/catalog/showcase';

export function ApplicationProcessIllustrations() {
  return (
    <section
      aria-label="Application overview"
      className="border-b border-line bg-white py-11 sm:py-14"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Application Process
            </p>
            <h2 className="mt-1 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[30px]">
              How Steel Coat® Transforms Existing Metal
            </h2>
          </div>
          <p className="text-xs text-muted">Continuous on-site process · 15-min touch-dry</p>
        </div>

        {/* Single continuous studio photograph — clean edge-to-edge scaling from 390px to 1440px */}
        <div className="overflow-hidden rounded-[4px] border border-line bg-[#EFECE4]">
          <StoreImage
            src="/preview/process-steps-v1.avif"
            alt="Stainless steel handrail transitioning seamlessly from brushed silver cleaned with a microfiber cloth, through precision HVLP gold metallic spray mist, into a mirror-gloss 24K gold finish"
            width={1344}
            height={507}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1196px"
            className="h-auto w-full object-cover"
          />
        </div>

        <ol className="mt-6 grid grid-cols-1 divide-y divide-line md:mt-7 md:grid-cols-3 md:divide-x md:divide-y-0">
          {APPLICATION_STEPS.map((step, idx) => (
            <li
              key={step.num}
              className="py-4 first:pt-0 last:pb-0 md:px-7 md:py-0 first:md:pl-0 last:md:pr-0"
            >
              <span className="font-display text-[11px] font-bold tracking-[0.1em] text-copper uppercase tabular-nums">
                Step 0{idx + 1}
              </span>
              <h3 className="mt-1 font-display text-[15.5px] font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
