'use client';

import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import type { DisplayCurrency } from '@/config/commerce';

const OPTIONS: readonly { readonly code: DisplayCurrency; readonly label: string }[] = [
  { code: 'INR', label: 'INR ₹' },
  { code: 'USD', label: 'USD $' },
  { code: 'AED', label: 'AED د.إ' },
  { code: 'EUR', label: 'EUR €' },
  { code: 'GBP', label: 'GBP £' },
];

export function CurrencySwitcher() {
  const { currency, setCurrency } = useDisplayCurrency();

  return (
    <label className="inline-flex items-center">
      <span className="sr-only">Display currency (checkout settles in INR)</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
        className="min-h-[26px] cursor-pointer rounded-[2px] border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.06em] text-white outline-none hover:border-white/50 focus-visible:ring-2 focus-visible:ring-copper-soft tabular-nums"
        aria-label="Select display currency"
      >
        {OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code} className="bg-navy-deep text-white">
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
