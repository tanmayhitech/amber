import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminHealthPage() {
  await requireAdminOrRedirect('owner');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">System Health (Read-Only)</h1>
      <p className="mt-2 text-sm text-muted">
        Probe <code className="text-ink">/api/health</code> for DB ping latency. Health checks never
        mutate stock or create synthetic orders.
      </p>
    </div>
  );
}
