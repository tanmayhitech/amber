import { StoreImage } from '@/components/media/StoreImage';
import { ParallaxImageFrame } from '@/components/motion/ParallaxImageFrame';
import { APPLICATION_STEPS } from '@/features/catalog/showcase';

export function ApplicationProcessIllustrations() {
  return (
    <section
      aria-label="Application overview"
      className="border-b border-line bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-7 flex flex-col justify-between gap-2 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Application Process
            </p>
            <h2 className="mt-1.5 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
              How Steel Coat® Transforms Existing Metal
            </h2>
          </div>
          <p className="text-xs text-muted">Continuous on-site process · 15-min touch-dry</p>
        </div>

        {/* Continuous studio photograph with gentle GPU scroll-depth motion */}
        <ParallaxImageFrame className="rounded-[4px] border border-line bg-[#EFECE4]">
          <StoreImage
            src="/preview/process-steps-v1.avif"
            alt="Stainless steel handrail transitioning seamlessly from brushed silver cleaned with a microfiber cloth, through precision HVLP gold metallic spray mist, into a mirror-gloss 24K gold finish"
            width={1344}
            height={507}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1196px"
            className="h-auto w-full object-cover"
          />
        </ParallaxImageFrame>

        <ol className="mt-7 grid grid-cols-1 divide-y divide-line md:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {APPLICATION_STEPS.map((step, idx) => (
            <li
              key={step.num}
              className="py-5 first:pt-0 last:pb-0 md:px-8 md:py-0 first:md:pl-0 last:md:pr-0"
            >
              <span className="font-display text-[11px] font-bold tracking-[0.1em] text-copper uppercase tabular-nums">
                Step 0{idx + 1}
              </span>
              <h3 className="mt-1.5 font-display text-[16px] font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
