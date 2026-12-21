import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { DisplayCurrencyProvider } from '@/components/store/DisplayCurrencyContext';

export default function StoreLayout({ children }: { readonly children: ReactNode }) {
  return (
    <DisplayCurrencyProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </DisplayCurrencyProvider>
  );
}
