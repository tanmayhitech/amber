import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { FOOTER_COLUMNS } from '@/config/navigation';
import { NewsletterForm } from '@/components/layout/NewsletterForm';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-bold tracking-[0.06em]">
              GATIMAAN <span className="font-light text-white/75">INDUSTRIES</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Steel Coat™ PVD architectural coatings &amp; Glossic™ surface care — manufactured and
              dispatched direct from Kanpur Nagar.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/65">
              {BRAND_CONFIG.address.line1}, {BRAND_CONFIG.address.line2},{' '}
              {BRAND_CONFIG.address.city}, {BRAND_CONFIG.address.state} —{' '}
              {BRAND_CONFIG.address.pincode}
            </p>
            <p className="mt-2 text-xs text-copper-soft tabular-nums">
              {BRAND_CONFIG.supportEmail} · {BRAND_CONFIG.phoneDisplay}
            </p>
            <NewsletterForm />
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h2 className="text-xs font-semibold tracking-[0.12em] text-copper-soft uppercase">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-soft"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>GST-invoiced pan-India dispatch · Checkout settles in INR</p>
        </div>
      </div>
    </footer>
  );
}
