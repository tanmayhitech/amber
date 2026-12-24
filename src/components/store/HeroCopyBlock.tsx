import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';

interface HeroCopyBlockProps {
  readonly activePhrase: string;
  readonly prevPhrase: string;
  readonly activeColor: string;
  readonly activeShimmerHi: string;
  readonly prevColor: string;
  readonly tick: number;
  readonly mobileSwatchSlot?: ReactNode;
}

function splitPhrase(phrase: string): { prefix: string; shade: string } {
  const idx = phrase.indexOf(' ');
  if (idx === -1) return { prefix: '', shade: phrase };
  return { prefix: phrase.slice(0, idx + 1), shade: phrase.slice(idx + 1) };
}

/**
 * Editorial Hero copy block: Headline → Action → Proof.
 * Single accent color (the active metal phrase) + crisp monochrome white CTA
 * + hairline 3-column metrics row with zero middot clutter or color clash.
 */
export function HeroCopyBlock({
  activePhrase,
  prevPhrase,
  activeColor,
  activeShimmerHi,
  prevColor,
  tick,
  mobileSwatchSlot,
}: HeroCopyBlockProps) {
  const activeParts = splitPhrase(activePhrase);
  const prevParts = splitPhrase(prevPhrase);

  return (
    <div className="max-w-[600px] text-left lg:self-center">
      <h1
        className="font-display text-[31px] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-[46px] lg:text-[58px] lg:leading-[1.03] lg:tracking-[-0.035em]"
        style={{ textShadow: '0 2px 16px rgba(0,0,0,0.45)' }}
      >
        Turn Plain Steel
        <br />
        <span className="font-normal whitespace-nowrap lg:font-light">
          <span className="transition-colors duration-700 ease-out" style={{ color: activeColor }}>
            {activeParts.prefix}
          </span>
          <span className="relative -mb-[0.10em] inline-grid overflow-hidden pb-[0.10em] align-top">
            <span className="sr-only">{activeParts.shade}</span>
            {tick > 0 && (
              <span
                key={`chars-out-${tick}`}
                aria-hidden="true"
                className="col-start-1 row-start-1 inline-flex whitespace-nowrap"
                style={{ color: prevColor }}
              >
                {Array.from(prevParts.shade).map((ch, i) => (
                  <span
                    key={i}
                    className="animate-hero-char-out inline-block"
                    style={{ '--char-i': i } as CSSProperties}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            )}
            <span
              key={`chars-in-${tick}`}
              aria-hidden="true"
              className="col-start-1 row-start-1 inline-flex whitespace-nowrap"
              style={
                {
                  '--metal-base': activeColor,
                  '--metal-hi': activeShimmerHi,
                  color: activeColor,
                } as CSSProperties
              }
            >
              {Array.from(activeParts.shade).map((ch, i) => (
                <span
                  key={i}
                  className={`inline-block ${tick > 0 ? 'animate-hero-char-in' : ''}`}
                  style={{ '--char-i': i } as CSSProperties}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
          </span>
        </span>
        <br />
        In One Afternoon.
      </h1>

      {mobileSwatchSlot}

      <div className="mt-4 flex flex-col items-stretch gap-2 sm:mt-6 lg:mt-7 lg:flex-row lg:items-center lg:gap-x-7">
        <Link
          href="/#finishes"
          className="btn-lux btn-lux-light group inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#F8F6F1] px-6 text-[12px] font-bold tracking-[0.07em] whitespace-nowrap text-navy-deep uppercase hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:w-auto lg:bg-white/96 lg:px-7"
        >
          <span>Choose Your Finish</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
        <Link
          href="/#how-it-works"
          className="hidden min-h-[44px] items-center justify-start text-[13.5px] font-medium whitespace-nowrap text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex"
        >
          <span className="border-b border-white/35 pb-0.5 transition-colors hover:border-white">
            See 3-step guide
          </span>
        </Link>
      </div>

      <dl className="mt-5 grid w-full grid-cols-3 gap-3 border-t border-white/14 pt-3.5 sm:gap-5 lg:mt-7 lg:max-w-[440px] lg:gap-6 lg:pt-4">
        <div className="flex flex-col gap-0.5 lg:gap-1">
          <dt className="text-[10.5px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            PVD Shades
          </dt>
          <dd className="order-first font-display text-[17px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            60+
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-white/14 pl-3.5 lg:gap-1 lg:border-white/12 lg:pl-6">
          <dt className="text-[10.5px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            Touch-Dry
          </dt>
          <dd className="order-first font-display text-[17px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            15 min
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-white/14 pl-3.5 lg:gap-1 lg:border-white/12 lg:pl-6">
          <dt className="text-[10.5px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            Pack Sizes
          </dt>
          <dd className="order-first font-display text-[17px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            3
          </dd>
        </div>
      </dl>
    </div>
  );
}
