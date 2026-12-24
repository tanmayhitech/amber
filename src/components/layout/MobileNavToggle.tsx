'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';

const MOBILE_QUICK_RANGES = [
  { label: 'Mirror Gloss (25)', href: '/collections/pvd-glossy' },
  { label: 'PVD Matte (25)', href: '/collections/pvd-matte' },
  { label: 'Antique (10)', href: '/collections/antique-finishes' },
] as const;

const MOBILE_LINKS = [
  { label: 'All Products', href: '/collections/all' },
  { label: 'Explore Finishes', href: '/#finishes' },
  { label: 'Featured Packs', href: '/#products' },
  { label: 'Why Choose Us', href: '/#why-us' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Track Order', href: '/track-order' },
  { label: 'Contact & Bulk Quote', href: '/#bulk-trade' },
] as const;

export function MobileNavToggle() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          {open ? (
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" />
          ) : (
            <path d="M2.5 5h13M2.5 9h13M2.5 13h13" stroke="currentColor" strokeWidth="1.5" />
          )}
        </svg>
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[89px] z-40 bg-black/25 sm:top-[101px]"
          />
          <div
            id="mobile-nav-drawer"
            className="fixed inset-x-0 top-[89px] z-50 border-b border-line bg-white shadow-[0_18px_36px_rgba(14,14,16,0.16)] sm:top-[101px]"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-[1260px] px-4 py-4">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-copper uppercase">
                Shade Configurators
              </p>
              <div className="mb-3 grid grid-cols-3 gap-2">
                {MOBILE_QUICK_RANGES.map((range) => (
                  <Link
                    key={range.href}
                    href={range.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[40px] items-center justify-center rounded-[2px] border border-line bg-surface px-2 py-1.5 text-center text-[11px] font-semibold text-ink hover:border-ink"
                  >
                    {range.label}
                  </Link>
                ))}
              </div>
              <ul className="divide-y divide-line border-t border-line">
                {MOBILE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center text-[13px] font-semibold tracking-[0.05em] text-ink uppercase hover:text-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
                <span>Export &amp; Trade Desk</span>
                <a
                  href={`tel:${BRAND_CONFIG.phoneE164}`}
                  className="font-semibold text-ink tabular-nums"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
