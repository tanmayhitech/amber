import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminAnalyticsPage() {
  await requireAdminOrRedirect('ops');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Analytics</h1>
      <p className="mt-2 text-sm text-muted">
        Real PostgreSQL revenue, GST collected, and repeat-buyer aggregations will populate once
        live orders are captured.
      </p>
    </div>
  );
}
