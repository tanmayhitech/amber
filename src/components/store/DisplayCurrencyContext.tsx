'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { DISPLAY_CURRENCIES, type DisplayCurrency } from '@/config/commerce';
import { formatDisplayPrice } from '@/lib/format/money';

/** Indicative display-only conversion rates; checkout & GST invoices always settle in INR. */
const FX_RATES: Readonly<Record<Exclude<DisplayCurrency, 'INR'>, number>> = {
  USD: 1 / 84,
  AED: 1 / 23,
  EUR: 1 / 91,
  GBP: 1 / 106,
};

interface DisplayCurrencyContextValue {
  readonly currency: DisplayCurrency;
  readonly setCurrency: (next: DisplayCurrency) => void;
  readonly formatPaise: (inrPaise: number) => string;
}

const DisplayCurrencyContext = createContext<DisplayCurrencyContextValue | null>(null);

export function DisplayCurrencyProvider({ children }: { readonly children: ReactNode }) {
  const [currency, setCurrency] = useState<DisplayCurrency>('INR');

  const value = useMemo<DisplayCurrencyContextValue>(
    () => ({
      currency,
      setCurrency: (next) => {
        if (DISPLAY_CURRENCIES.includes(next)) setCurrency(next);
      },
      formatPaise: (inrPaise) => formatDisplayPrice(inrPaise, currency, FX_RATES),
    }),
    [currency],
  );

  return (
    <DisplayCurrencyContext.Provider value={value}>{children}</DisplayCurrencyContext.Provider>
  );
}

export function useDisplayCurrency(): DisplayCurrencyContextValue {
  const ctx = useContext(DisplayCurrencyContext);
  if (!ctx) {
    return {
      currency: 'INR',
      setCurrency: () => undefined,
      formatPaise: (inrPaise) => formatDisplayPrice(inrPaise, 'INR', FX_RATES),
    };
  }
  return ctx;
}

export function DisplayPrice({
  paise,
  prefix = '',
}: {
  readonly paise: number;
  readonly prefix?: string;
}) {
  const { formatPaise } = useDisplayCurrency();
  return (
    <>
      {prefix}
      {formatPaise(paise)}
    </>
  );
}

export function DisplayPriceRange({
  minPaise,
  maxPaise,
}: {
  readonly minPaise: number;
  readonly maxPaise: number;
}) {
  const { formatPaise } = useDisplayCurrency();
  return (
    <>
      {formatPaise(minPaise)}–{formatPaise(maxPaise)}
    </>
  );
}
