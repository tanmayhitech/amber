import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import { BRAND_CONFIG } from '@/config/brand';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  title: {
    default: `${BRAND_CONFIG.name} — Steel Coat™ Architectural PVD Coatings`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description:
    'Factory-direct Steel Coat™ PVD coatings and Glossic™ surface care engineered in Kanpur for SS 202, 304 & 316 railings, interiors, and trade.',
  icons: {
    icon: [{ url: '/icon.svg?v=2', type: 'image/svg+xml' }],
    apple: '/icon.svg?v=2',
  },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
