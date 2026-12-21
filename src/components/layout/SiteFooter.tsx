import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { BRAND_CONFIG } from '@/config/brand';

export function SiteFooter() {
  return (
    <>
      {/* Popular Shades Ribbon */}
      <div className="border-t-2 border-[#C86438] bg-navy-mid py-3.5 text-[12px] text-[#EEF2F5]">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
          <strong className="font-display text-[11.5px] font-bold tracking-[0.06em] uppercase">
            Popular Shades
          </strong>
          <span className="text-white/90">
            PVD Rose Gold (GI02) &nbsp;|&nbsp; PVD Sunlight Gold (GI01) &nbsp;|&nbsp; PVD Copper
            (GI04) &nbsp;|&nbsp; SS Matte Black (GI17) &nbsp;|&nbsp; Clear Lock (GI05) &nbsp;|&nbsp;
            Glossic (PC-02)
          </span>
        </div>
      </div>

      {/* Main Prussian Navy Footer */}
      <footer className="bg-navy py-13 text-[#E9EEF2]">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-9 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1fr_1fr_1.2fr_1.1fr]">
          <div>
            <h2 className="mb-3.5 font-display text-[12.5px] font-semibold tracking-[0.05em] text-copper-soft uppercase">
              Products
            </h2>
            <ul className="space-y-2 text-[12.5px] text-[#CFD9E2]">
              <li>
                <Link href="/collections/pvd-glossy" className="hover:text-white">
                  PVD Mirror &amp; Matte (7 Shades)
                </Link>
              </li>
              <li>
                <Link href="/collections/metallic-twin" className="hover:text-white">
                  Metallic 1 Ltr Twin Packs
                </Link>
              </li>
              <li>
                <Link href="/collections/antique-finishes" className="hover:text-white">
                  Brushed Antique Gold Kit
                </Link>
              </li>
              <li>
                <Link href="/collections/clear-coat-and-kits" className="hover:text-white">
                  Anti-Scratch Clear Lock
                </Link>
              </li>
              <li>
                <Link href="/collections/glossic-care" className="hover:text-white">
                  Glossic™ Surface Polish
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3.5 font-display text-[12.5px] font-semibold tracking-[0.05em] text-copper-soft uppercase">
              Policies &amp; Trade
            </h2>
            <ul className="space-y-2 text-[12.5px] text-[#CFD9E2]">
              <li>
                <Link href="/help#shipping" className="hover:text-white">
                  48-Hr Kanpur Dispatch
                </Link>
              </li>
              <li>
                <Link href="/help#returns" className="hover:text-white">
                  Replacement Terms
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="hover:text-white">
                  GST Tax Invoices (B2B)
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="hover:text-white">
                  Dealer &amp; Bulk Enquiries
                </Link>
              </li>
              <li>
                <Link href="/help#how-it-works" className="hover:text-white">
                  Spray Application Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3.5 font-display text-[12.5px] font-semibold tracking-[0.05em] text-copper-soft uppercase">
              Kanpur Plant
            </h2>
            <ul className="space-y-2 text-[12.5px] text-[#CFD9E2]">
              <li>Gatimaan Industries (Steel Coat™)</li>
              <li>{BRAND_CONFIG.address.line1}</li>
              <li>
                {BRAND_CONFIG.address.line2}, {BRAND_CONFIG.address.city}
              </li>
              <li>
                {BRAND_CONFIG.address.state} — {BRAND_CONFIG.address.pincode}
              </li>
              <li className="tabular-nums">Trade Desk: {BRAND_CONFIG.phoneDisplay}</li>
            </ul>
          </div>

          <div className="sm:text-right">
            <StoreImage
              src="/preview/gi-logo-white.webp"
              alt={BRAND_CONFIG.name}
              width={110}
              height={46}
              sizes="110px"
              className="mb-3.5 h-[46px] w-auto object-contain sm:ml-auto"
            />
            <div className="text-[11.5px] leading-relaxed text-[#B5C3CF]">
              {BRAND_CONFIG.supportEmail}
              <br />
              www.{BRAND_CONFIG.domain}
              <br />© {BRAND_CONFIG.name} · Kanpur, India
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
