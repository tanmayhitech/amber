import { requireAdminOrRedirect } from '@/lib/auth/require-admin';
import { createSupabaseAdminClient } from '@/lib/db/admin';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  await requireAdminOrRedirect('catalog');
  const admin = createSupabaseAdminClient();

  const [productsRes, ordersRes, inquiriesRes] = await Promise.all([
    admin.from('products').select('id', { count: 'exact', head: true }),
    admin.from('orders').select('id', { count: 'exact', head: true }),
    admin.from('inquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
  ]);

  const cards = [
    { label: 'Total Products', value: productsRes.count ?? 0 },
    { label: 'Total Orders', value: ordersRes.count ?? 0 },
    { label: 'New Inquiries', value: inquiriesRes.count ?? 0 },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Overview</h1>
      <p className="mt-1 text-sm text-muted">
        Live PostgreSQL counts only — zero estimated or simulated analytics.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="border border-line bg-white p-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">
              {c.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-navy tabular-nums">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
