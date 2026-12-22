import type { CSSProperties } from 'react';
import Link from 'next/link';

interface HeroCopyBlockProps {
  readonly activePhrase: string;
  readonly prevPhrase: string;
  readonly activeColor: string;
  readonly activeShimmerHi: string;
  readonly prevColor: string;
  readonly tick: number;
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
}: HeroCopyBlockProps) {
  const activeParts = splitPhrase(activePhrase);
  const prevParts = splitPhrase(prevPhrase);

  return (
    <div className="max-w-[600px] text-left lg:self-center">
      <h1
        className="font-display text-[33px] leading-[1.05] font-bold tracking-[-0.032em] text-white sm:text-[46px] lg:text-[58px] lg:leading-[1.03] lg:tracking-[-0.035em]"
        style={{ textShadow: '0 3px 22px rgba(0,0,0,0.62)' }}
      >
        Turn Plain Steel
        <br />
        <span className="font-light whitespace-nowrap">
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

      <div className="mt-5 flex flex-col items-start gap-2 sm:mt-7 lg:mt-8 lg:flex-row lg:items-center lg:gap-x-7">
        <Link
          href="/#finishes"
          className="btn-lux btn-lux-light group inline-flex h-[44px] w-auto items-center justify-center gap-2 rounded-[2px] bg-white/96 px-6 text-[12px] font-bold tracking-[0.065em] whitespace-nowrap text-navy-deep uppercase shadow-[0_12px_30px_rgba(0,0,0,0.48)] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-[46px] lg:px-7 lg:tracking-[0.07em] lg:shadow-none"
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

      <dl className="mt-4 grid max-w-[330px] grid-cols-3 gap-3.5 border-t border-white/16 pt-3 sm:mt-5 lg:mt-9 lg:max-w-[440px] lg:gap-6 lg:border-white/14 lg:pt-5">
        <div className="flex flex-col gap-0.5 lg:gap-1">
          <dt className="text-[10px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            PVD Shades
          </dt>
          <dd className="order-first font-display text-[15px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            60+
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-white/14 pl-3.5 lg:gap-1 lg:border-white/12 lg:pl-6">
          <dt className="text-[10px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            Touch-Dry
          </dt>
          <dd className="order-first font-display text-[15px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            15 min
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-white/14 pl-3.5 lg:gap-1 lg:border-white/12 lg:pl-6">
          <dt className="text-[10px] font-medium tracking-[0.02em] text-[#B8B6B0] lg:text-[11px]">
            Pack Sizes
          </dt>
          <dd className="order-first font-display text-[15px] leading-tight font-semibold text-white tabular-nums lg:text-[22px] lg:leading-none">
            3
          </dd>
        </div>
      </dl>
    </div>
  );
}
