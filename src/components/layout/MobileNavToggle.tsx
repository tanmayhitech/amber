'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const MOBILE_LINKS = [
  { label: 'Finishes', href: '/#finishes' },
  { label: 'Shop Featured', href: '/#products' },
  { label: 'All Products', href: '/collections/all' },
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
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C6D0DC] text-ink transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          {open ? (
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.75" />
          ) : (
            <path d="M2.5 4.5h13M2.5 9h13M2.5 13.5h13" stroke="currentColor" strokeWidth="1.75" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[92px] z-50 border-b border-line bg-white shadow-[0_18px_36px_rgba(16,35,54,0.16)] sm:top-[96px]"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-[1260px] px-5 py-4">
            <ul className="divide-y divide-line">
              {MOBILE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-[13px] font-semibold tracking-[0.05em] text-ink uppercase hover:text-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
