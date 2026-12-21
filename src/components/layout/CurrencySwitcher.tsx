'use client';

import { useState } from 'react';
import { DISPLAY_CURRENCIES, type DisplayCurrency } from '@/config/commerce';

/**
 * Tiny client leaf for display-only currency preference in the B4 top bar.
 * Checkout and GST invoicing always settle strictly in INR.
 */
export function CurrencySwitcher() {
  const [currency, setCurrency] = useState<DisplayCurrency>('INR');

  return (
    <label className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-white/80">
      <span className="sr-only">Display currency (checkout settles in INR)</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
        className="cursor-pointer rounded-[2px] border border-white/25 bg-transparent px-1.5 py-0.5 text-[11px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-copper-soft"
        aria-label="Display currency"
      >
        {DISPLAY_CURRENCIES.map((code) => (
          <option key={code} value={code} className="bg-navy-deep text-white">
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}
