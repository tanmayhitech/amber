import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { BagCountLink } from '@/components/layout/BagCountLink';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { MobileNavToggle } from '@/components/layout/MobileNavToggle';
import { StoreImage } from '@/components/media/StoreImage';

/**
 * Locked B4 Top Bar + Clean Original GI Monogram Header.
 * Responsive across 320px–1920px with zero horizontal overflow and mobile drawer.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* B4 Top Credibility Bar */}
      <div className="bg-navy-deep text-[#E2EAF1]">
        <div className="mx-auto flex h-8 max-w-[1260px] items-center justify-between gap-3 px-4 text-[10px] font-medium tracking-[0.07em] uppercase sm:h-9 sm:px-8 sm:text-[10.5px] sm:tracking-[0.08em]">
          <div className="flex min-w-0 items-center gap-2.5 truncate">
            <span className="truncate">Kanpur Plant Direct</span>
            <span className="hidden text-white/30 sm:inline">·</span>
            <span className="hidden sm:inline">48-Hr Dispatch</span>
            <span className="hidden text-white/30 md:inline">·</span>
            <span className="hidden md:inline">GST Invoices</span>
          </div>
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <a
              href={`tel:${BRAND_CONFIG.phoneE164}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-soft sm:inline-flex"
            >
              <span>Trade Desk</span>
              <span className="text-copper-soft tabular-nums">{BRAND_CONFIG.phoneDisplay}</span>
            </a>
            <span className="hidden text-white/30 sm:inline">·</span>
            <CurrencySwitcher />
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex h-[60px] max-w-[1260px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 lg:h-[78px]">
          <Link
            href="/"
            aria-label={BRAND_CONFIG.name}
            className="inline-flex min-w-0 shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:gap-3.5"
          >
            <StoreImage
              src="/preview/gi-monogram.png"
              alt="GI"
              width={54}
              height={32}
              sizes="54px"
              className="h-7 w-auto object-contain sm:h-8"
            />
            <span className="h-6 w-px bg-[#C4CED9] sm:h-7" aria-hidden="true" />
            <span className="flex flex-col justify-center leading-none">
              <strong className="font-display text-[15px] font-bold tracking-[0.07em] text-[#0D0F12] uppercase sm:text-[16.5px]">
                Gatimaan
              </strong>
              <span className="mt-1 font-display text-[8.5px] font-semibold tracking-[0.3em] text-[#0D0F12] uppercase sm:text-[9px]">
                Industries
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-[12px] font-semibold tracking-[0.045em] text-[#1F2A36] uppercase lg:flex"
          >
            <Link
              href="/#finishes"
              className="border-b-2 border-[#C86438] py-1 font-bold text-[#132436]"
            >
              Finishes
            </Link>
            <Link href="/#products" className="py-1 transition-colors hover:text-navy">
              Shop
            </Link>
            <Link href="/#why-us" className="py-1 transition-colors hover:text-navy">
              Why Choose Us
            </Link>
            <Link href="/#how-it-works" className="py-1 transition-colors hover:text-navy">
              How It Works
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <BagCountLink />
            <Link
              href="/#bulk-trade"
              className="hidden h-9 items-center bg-navy px-4 text-[11.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase transition-colors hover:bg-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:inline-flex"
            >
              Get Bulk Quote →
            </Link>
            <MobileNavToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
