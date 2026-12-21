import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  await requireAdminOrRedirect('ops');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Orders &amp; Fulfilment</h1>
      <p className="mt-2 text-sm text-muted">
        Server-paginated order queue, manual AWB dispatch,{' '}
        <code className="text-ink">process_return_atomic</code> RTO/returns, and GST PDF invoice /
        barcode packing slip streaming.
      </p>
    </div>
  );
}
