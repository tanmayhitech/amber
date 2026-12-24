import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { PaymentTrustBadges } from '@/components/store/PaymentTrustBadges';
import { BRAND_CONFIG } from '@/config/brand';

export function SiteFooter() {
  return (
    <div className="relative z-10">
      {/* Main Obsidian Footer (balanced, breathable mobile layout) */}
      <footer className="border-t-2 border-brass bg-navy pt-10 pb-20 text-[#ECEAE5] sm:py-13 lg:pb-12">
        <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-x-6 gap-y-7 px-5 sm:px-8 lg:grid-cols-[1fr_1fr_1.2fr_1.1fr] lg:gap-9">
          <div>
            <h2 className="mb-2.5 font-display text-[12px] font-semibold tracking-[0.05em] text-copper-soft uppercase sm:mb-3.5 sm:text-[12.5px]">
              Products
            </h2>
            <ul className="space-y-0 text-[12.5px] text-[#D4D1CA] sm:space-y-1">
              <li>
                <Link
                  href="/collections/pvd-glossy"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
                  PVD Mirror &amp; Matte
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/metallic-twin"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
                  Metallic Twin Packs
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/antique-finishes"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
                  Antique Gold Kit
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/clear-coat-and-kits"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
                  Anti-Scratch Clear Lock
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/glossic-care"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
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
            <ul className="space-y-0 text-[12.5px] text-[#D4D1CA] sm:space-y-1">
              <li>
                <Link
                  href="/help#shipping"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
                  48-Hr Dispatch
                </Link>
              </li>
              <li>
                <Link href="/help#returns" className="inline-block py-2 hover:text-white sm:py-1.5">
                  Replacement Terms
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="inline-block py-2 hover:text-white sm:py-1.5">
                  GST Tax Invoices
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="inline-block py-2 hover:text-white sm:py-1.5">
                  Dealer Enquiries
                </Link>
              </li>
              <li>
                <Link
                  href="/help#how-it-works"
                  className="inline-block py-2 hover:text-white sm:py-1.5"
                >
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

        <div className="mx-auto mt-8 flex max-w-[1260px] flex-col gap-3.5 border-t border-white/10 px-5 pt-6 sm:mt-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[11px] leading-relaxed text-[#B9B6AE]">
            Accepted payments via Razorpay · Checkout settles in INR · Export enquiries welcome
          </p>
          <PaymentTrustBadges variant="dark" className="max-w-[340px] sm:max-w-none" />
        </div>
      </footer>
    </div>
  );
}
