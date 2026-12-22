import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { BRAND_CONFIG } from '@/config/brand';

const POPULAR_SHADES = [
  { label: 'PVD Rose Gold (GI02)', href: '/collections/pvd-glossy' },
  { label: 'PVD Sunlight Gold (GI01)', href: '/collections/pvd-glossy' },
  { label: 'PVD Copper (GI04)', href: '/collections/pvd-glossy' },
  { label: 'SS Matte Black (GI17)', href: '/collections/pvd-matte' },
  { label: 'Clear Lock (GI05)', href: '/collections/clear-coat-and-kits' },
  { label: 'Glossic (PC-02)', href: '/collections/glossic-care' },
] as const;

export function SiteFooter() {
  return (
    <div className="relative z-10">
      {/* Popular Shades Ribbon — clickable chips, horizontal swipe on mobile */}
      <div className="border-t-2 border-brass bg-navy-mid py-3 text-[12px] text-[#EFEEEA]">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8">
          <strong className="shrink-0 font-display text-[11px] font-bold tracking-[0.06em] uppercase sm:text-[11.5px]">
            Popular Shades
          </strong>
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:justify-end sm:overflow-visible sm:pb-0">
            {POPULAR_SHADES.map((shade) => (
              <Link
                key={shade.label}
                href={shade.href}
                className="inline-flex min-h-[32px] shrink-0 items-center border border-white/15 bg-white/5 px-2.5 text-[11px] whitespace-nowrap text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-copper-soft hover:bg-white/10 hover:text-white"
              >
                {shade.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Obsidian Footer (2-column compact layout on mobile) */}
      <footer className="bg-navy py-10 text-[#ECEAE5] sm:py-13">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-x-6 gap-y-8 px-4 sm:px-8 lg:grid-cols-[1fr_1fr_1.2fr_1.1fr] lg:gap-9">
          <div>
            <h2 className="mb-2.5 font-display text-[12px] font-semibold tracking-[0.05em] text-copper-soft uppercase sm:mb-3.5 sm:text-[12.5px]">
              Products
            </h2>
            <ul className="space-y-0.5 text-[12.5px] text-[#D4D1CA] sm:space-y-1">
              <li>
                <Link
                  href="/collections/pvd-glossy"
                  className="inline-block py-1.5 hover:text-white"
                >
                  PVD Mirror &amp; Matte
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/metallic-twin"
                  className="inline-block py-1.5 hover:text-white"
                >
                  Metallic Twin Packs
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/antique-finishes"
                  className="inline-block py-1.5 hover:text-white"
                >
                  Antique Gold Kit
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/clear-coat-and-kits"
                  className="inline-block py-1.5 hover:text-white"
                >
                  Anti-Scratch Clear Lock
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/glossic-care"
                  className="inline-block py-1.5 hover:text-white"
                >
                  Glossic™ Polish
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2.5 font-display text-[12px] font-semibold tracking-[0.05em] text-copper-soft uppercase sm:mb-3.5 sm:text-[12.5px]">
              Policies &amp; Trade
            </h2>
            <ul className="space-y-0.5 text-[12.5px] text-[#D4D1CA] sm:space-y-1">
              <li>
                <Link href="/help#shipping" className="inline-block py-1.5 hover:text-white">
                  48-Hr Dispatch
                </Link>
              </li>
              <li>
                <Link href="/help#returns" className="inline-block py-1.5 hover:text-white">
                  Replacement Terms
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="inline-block py-1.5 hover:text-white">
                  GST Tax Invoices
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="inline-block py-1.5 hover:text-white">
                  Dealer Enquiries
                </Link>
              </li>
              <li>
                <Link href="/help#how-it-works" className="inline-block py-1.5 hover:text-white">
                  Application Guide
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-2.5 font-display text-[12px] font-semibold tracking-[0.05em] text-copper-soft uppercase sm:mb-3.5 sm:text-[12.5px]">
              Kanpur Plant
            </h2>
            <ul className="space-y-1.5 text-[12.5px] text-[#D4D1CA]">
              <li>Gatimaan Industries (Steel Coat™)</li>
              <li>
                {BRAND_CONFIG.address.line1}, {BRAND_CONFIG.address.line2}
              </li>
              <li>
                {BRAND_CONFIG.address.city}, {BRAND_CONFIG.address.state} —{' '}
                {BRAND_CONFIG.address.pincode}
              </li>
              <li className="tabular-nums">
                Trade Desk:{' '}
                <a
                  href={`tel:${BRAND_CONFIG.phoneE164}`}
                  className="text-copper-soft hover:text-white"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 border-t border-white/10 pt-6 lg:col-span-1 lg:border-t-0 lg:pt-0 lg:text-right">
            <StoreImage
              src="/preview/gi-logo-white.png"
              alt={BRAND_CONFIG.name}
              width={110}
              height={46}
              sizes="110px"
              className="mb-3 h-[42px] w-auto object-contain lg:ml-auto lg:h-[46px]"
            />
            <div className="space-y-1 text-[11.5px] leading-relaxed text-[#B9B6AE]">
              <div>
                <a href={`mailto:${BRAND_CONFIG.supportEmail}`} className="hover:text-white">
                  {BRAND_CONFIG.supportEmail}
                </a>
              </div>
              <div>
                <a href={BRAND_CONFIG.siteUrl} className="hover:text-white">
                  www.{BRAND_CONFIG.domain}
                </a>
              </div>
              <div>© {BRAND_CONFIG.name} · Kanpur, India</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
