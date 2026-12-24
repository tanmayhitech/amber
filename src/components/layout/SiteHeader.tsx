import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { BagCountLink } from '@/components/layout/BagCountLink';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { MobileNavToggle } from '@/components/layout/MobileNavToggle';
import { StoreImage } from '@/components/media/StoreImage';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';

/**
 * Locked B4 Top Bar + Clean Original GI Monogram Header.
 * Responsive across 320px–1920px with zero horizontal overflow and mobile drawer.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Global Utility Bar — Obsidian */}
      <div className="bg-navy-deep text-[#E8E6E1]">
        <div className="mx-auto flex h-8 max-w-[1260px] items-center justify-between gap-4 px-4 text-[10px] font-medium tracking-[0.06em] sm:h-9 sm:px-8 sm:text-[10.5px]">
          <p className="min-w-0 truncate text-white/85">
            <span className="hidden uppercase sm:inline">Factory-Direct</span>
            <span className="mx-2 hidden text-white/25 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="uppercase">Made in India</span>
            <span className="mx-2 text-white/25" aria-hidden="true">
              ·
            </span>
            <span className="uppercase">Worldwide Export</span>
          </p>
          <div className="flex shrink-0 items-center gap-3.5 sm:gap-4">
            <a
              href={`tel:${BRAND_CONFIG.phoneE164}`}
              className="hidden items-center text-white/80 transition-colors hover:text-copper-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-soft tabular-nums sm:inline-flex"
            >
              {BRAND_CONFIG.phoneDisplay}
            </a>
            <span className="hidden h-3 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
            <CurrencySwitcher />
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex h-[56px] max-w-[1260px] items-center justify-between gap-3 px-4 sm:h-[64px] sm:gap-6 sm:px-8 lg:h-[78px]">
          <Link
            href="/"
            aria-label={BRAND_CONFIG.name}
            className="inline-flex min-w-0 shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:gap-3.5"
          >
            <StoreImage
              src="/preview/gi-monogram.png"
              alt="GI"
              width={54}
              height={32}
              sizes="54px"
              className="h-6.5 w-auto object-contain sm:h-8"
            />
            <span className="h-5.5 w-px bg-[#CBC8C0] sm:h-7" aria-hidden="true" />
            <span className="flex flex-col justify-center leading-none">
              <strong className="font-display text-[14px] font-bold tracking-[0.06em] text-ink uppercase sm:text-[16.5px] sm:tracking-[0.07em]">
                Gatimaan
              </strong>
              <span className="mt-0.5 font-display text-[8.5px] font-medium tracking-[0.24em] text-[#4C4B47] uppercase sm:mt-1 sm:text-[9px] sm:font-semibold sm:tracking-[0.3em] sm:text-ink">
                Industries
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[12px] font-semibold tracking-[0.045em] text-[#2A2926] uppercase lg:flex"
          >
            <Link href="/#finishes" className="border-b-2 border-brass py-1 font-bold text-ink">
              Finishes
            </Link>
            <Link href="/#products" className="nav-link-ux py-1 transition-colors hover:text-ink">
              Shop
            </Link>
            <Link href="/#why-us" className="nav-link-ux py-1 transition-colors hover:text-ink">
              Why Choose Us
            </Link>
            <Link
              href="/#how-it-works"
              className="nav-link-ux py-1 transition-colors hover:text-ink"
            >
              How It Works
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <BagCountLink />
            <Link
              href="/#bulk-trade"
              className="btn-lux hidden h-9 items-center bg-navy px-4 text-[11.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase hover:bg-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:inline-flex"
            >
              Get Bulk Quote →
            </Link>
            <MobileNavToggle />
          </div>
        </div>
        <ScrollProgressBar />
      </div>
    </header>
  );
}
