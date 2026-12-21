import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { STORE_NAV } from '@/config/navigation';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';

/**
 * Locked B4 Top Bar + Clean GI | GATIMAAN / INDUSTRIES Header.
 * Server Component — only CurrencySwitcher hydrates as a tiny leaf.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* B4 Announcement & Trade Utility Bar */}
      <div className="bg-navy-deep text-white">
        <div className="mx-auto flex h-9 max-w-[1260px] items-center justify-between gap-4 px-5 text-[11px] tracking-[0.08em] uppercase sm:px-8">
          <div className="flex min-w-0 items-center gap-4 truncate">
            <span className="truncate font-medium text-white/90">
              Factory-Direct from Kanpur · 48-Hr Dispatch · GST Billing
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`tel:${BRAND_CONFIG.phoneE164}`}
              className="hidden text-copper-soft transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-soft sm:inline tabular-nums"
            >
              Trade Query · {BRAND_CONFIG.phoneDisplay}
            </a>
            <CurrencySwitcher />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1260px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Clean GI monogram + divider + stacked GATIMAAN / INDUSTRIES */}
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <svg width="34" height="28" viewBox="0 0 64 52" aria-hidden="true" className="shrink-0">
              <rect width="64" height="52" rx="4" fill="#18324B" />
              <text
                x="50%"
                y="54%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontFamily="system-ui, sans-serif"
                fontWeight="700"
                fontSize="26"
                fill="#FFFFFF"
                letterSpacing="-1"
              >
                GI
              </text>
            </svg>
            <span className="h-7 w-px bg-line" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-bold tracking-[0.06em] text-ink">
                GATIMAAN
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-ink">
                INDUSTRIES
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {STORE_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-semibold tracking-[0.06em] text-ink uppercase transition-colors hover:text-copper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="inline-flex h-10 items-center border border-line px-3.5 text-[12px] font-semibold tracking-[0.06em] text-ink uppercase transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Bag
            </Link>
            <Link
              href="/contact#bulk"
              className="inline-flex h-10 items-center bg-navy-deep px-4 text-[12px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Get Bulk Quote →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
