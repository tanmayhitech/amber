import { Clock, Layers, Shield, Sparkles } from 'lucide-react';
import {
  PrepIllustrationSvg,
  SealIllustrationSvg,
  SprayIllustrationSvg,
} from '@/components/store/ApplicationStepSvgs';
import { APPLICATION_STEPS } from '@/features/catalog/showcase';

const STEP_VISUALS = [PrepIllustrationSvg, SprayIllustrationSvg, SealIllustrationSvg] as const;

const SUBSTRATE_BADGES = [
  { icon: Layers, label: 'Metals', detail: 'SS 202, 304, 316 & Brass' },
  { icon: Clock, label: 'Cure Time', detail: '15 Min Touch-Dry' },
  { icon: Sparkles, label: 'Application', detail: 'Direct On-Site Spray' },
  { icon: Shield, label: 'Protection', detail: 'Clear Lock Pairable' },
] as const;

export function ApplicationProcessIllustrations() {
  return (
    <section
      aria-label="Application overview"
      className="border-b border-line bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-copper uppercase">
              Visual Coating Guide
            </p>
            <h2 className="mt-1 font-display text-[26px] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
              How Steel Coat® Transforms Existing Metal
            </h2>
          </div>
          <p className="text-xs font-medium text-muted">
            Zero dismantling · Zero vacuum chamber delay
          </p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {APPLICATION_STEPS.map((step, idx) => {
            const Illustration = STEP_VISUALS[idx] ?? SealIllustrationSvg;
            return (
              <article
                key={step.num}
                className="flex min-w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-line bg-white shadow-[0_2px_10px_rgba(14,14,16,0.03)] transition-shadow hover:shadow-[0_10px_24px_rgba(14,14,16,0.07)] sm:min-w-[300px] md:min-w-0"
              >
                <div className="h-36 border-b border-line bg-[#FAF8F4] px-3 py-2 sm:h-44">
                  <Illustration />
                </div>
                <div className="flex flex-1 flex-col p-5">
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

        <div className="mt-6 grid w-full grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-[4px] border border-line bg-[#FAF8F4] md:grid-cols-4 md:divide-y-0">
          {SUBSTRATE_BADGES.map((item) => {
            const BadgeIcon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3 px-4 py-3.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-white text-copper ring-1 ring-black/8">
                  <BadgeIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold tracking-[0.06em] text-muted uppercase">
                    {item.label}
                  </p>
                  <p className="truncate text-xs font-semibold text-ink">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
