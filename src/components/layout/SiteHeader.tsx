import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { BagCountLink } from '@/components/layout/BagCountLink';
import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { StoreImage } from '@/components/media/StoreImage';

/**
 * Locked B4 Top Bar + Clean Real GI Monogram | Stacked GATIMAAN / INDUSTRIES Header.
 * Matches gatimaan-flagship-navy-copper.html / gatimaan-full-v3.jpg pixel-for-pixel.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* B4 Top Credibility Bar */}
      <div className="bg-navy-deep text-[#E2EAF1]">
        <div className="mx-auto flex h-9 max-w-[1260px] items-center justify-between gap-4 px-5 text-[10.5px] font-medium tracking-[0.08em] uppercase sm:px-8">
          <div className="flex min-w-0 items-center gap-3 truncate">
            <span>Kanpur Plant Direct</span>
            <span className="text-white/30">·</span>
            <span className="hidden sm:inline">48-Hr Dispatch</span>
            <span className="hidden text-white/30 sm:inline">·</span>
            <span className="hidden md:inline">GST Invoices</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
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
        <div className="mx-auto flex h-[78px] max-w-[1260px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            aria-label={BRAND_CONFIG.name}
            className="inline-flex shrink-0 items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <StoreImage
              src="/preview/gi-monogram.webp"
              alt="GI"
              width={54}
              height={32}
              sizes="54px"
              className="h-8 w-auto object-contain"
            />
            <span className="h-7 w-px bg-[#C4CED9]" aria-hidden="true" />
            <span className="flex flex-col justify-center leading-none">
              <strong className="font-display text-[16.5px] font-bold tracking-[0.07em] text-[#0D0F12] uppercase">
                Gatimaan
              </strong>
              <span className="mt-1 font-display text-[9px] font-semibold tracking-[0.305em] text-[#0D0F12] uppercase">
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
              Shop (16)
            </Link>
            <Link href="/#why-us" className="py-1 transition-colors hover:text-navy">
              Why Choose Us
            </Link>
            <Link href="/#how-it-works" className="py-1 transition-colors hover:text-navy">
              How It Works
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <BagCountLink />
            <Link
              href="/#bulk-trade"
              className="inline-flex h-9 items-center bg-navy px-4 text-[11.5px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-navy-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Get Bulk Quote →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
