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
  const active = OPTIONS.find((opt) => opt.code === currency) ?? OPTIONS[0]!;

  return (
    <label className="relative inline-flex cursor-pointer items-center gap-1 text-[10px] leading-none font-medium tracking-[0.06em] text-white/85 transition-colors hover:text-copper-soft focus-within:ring-1 focus-within:ring-copper-soft tabular-nums sm:text-[10.5px]">
      <span className="sr-only">Display currency (checkout settles in INR)</span>
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        <span>{active.label}</span>
        <svg viewBox="0 0 10 6" className="h-[5px] w-[8px] opacity-75" fill="none">
          <path
            d="M1 1L5 5L9 1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
