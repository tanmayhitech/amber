import {
  PrepIllustrationSvg,
  SealIllustrationSvg,
  SprayIllustrationSvg,
} from '@/components/store/ApplicationStepSvgs';
import { APPLICATION_STEPS } from '@/features/catalog/showcase';

const STEP_VISUALS = [PrepIllustrationSvg, SprayIllustrationSvg, SealIllustrationSvg] as const;

export function ApplicationProcessIllustrations() {
  return (
    <section
      aria-label="Application overview"
      className="border-b border-line bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Visual Coating Guide
            </p>
            <h2 className="mt-1 font-display text-[24px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[30px]">
              How Steel Coat® Transforms Existing Metal
            </h2>
          </div>
          <p className="text-xs font-medium text-muted">
            For SS 202, 304, 316 &amp; brass · Zero dismantling
          </p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {APPLICATION_STEPS.map((step, idx) => {
            const Illustration = STEP_VISUALS[idx] ?? SealIllustrationSvg;
            return (
              <article
                key={step.num}
                className="flex w-[78vw] max-w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white shadow-[0_2px_10px_rgba(14,14,16,0.03)] transition-shadow hover:shadow-[0_10px_24px_rgba(14,14,16,0.07)] md:w-auto md:max-w-none md:shrink"
              >
                <div className="h-36 border-b border-line bg-[#FAF8F4] px-3 py-2 sm:h-42">
                  <Illustration />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.1em] text-copper uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
                    Step 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
