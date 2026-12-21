import Link from 'next/link';
import type { ReactNode } from 'react';
import { ADMIN_NAV } from '@/config/navigation';
import { canAccessAdminRoute, requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminProtectedLayout({ children }: { readonly children: ReactNode }) {
  const admin = await requireAdminOrRedirect('catalog');

  return (
    <div className="grid min-h-screen bg-surface lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-white/10 bg-navy-deep px-5 py-6 text-white lg:border-r lg:border-b-0">
        <p className="font-display text-lg font-bold tracking-[0.04em]">GATIMAAN ADMIN</p>
        <p className="mt-1 text-[11px] text-copper-soft uppercase">
          {admin.role} · {admin.email}
        </p>
        <nav aria-label="Admin sections" className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {ADMIN_NAV.filter((item) => canAccessAdminRoute(admin.role, item.minRole)).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-[2px] px-3 py-2 text-xs font-semibold tracking-[0.06em] text-white/85 uppercase transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-6 lg:p-10">{children}</main>
    </div>
  );
}
