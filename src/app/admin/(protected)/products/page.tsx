import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  await requireAdminOrRedirect('catalog');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Products &amp; Stock</h1>
      <p className="mt-2 text-sm text-muted">
        Manage SKUs, <code className="text-ink">lead_time_days</code>,{' '}
        <code className="text-ink">hsn_code</code>, <code className="text-ink">gst_rate_bps</code>,
        presigned Supabase Storage image uploads (
        <code className="text-ink">/api/admin/uploads/presign</code>), and safe{' '}
        <code className="text-ink">adjust_inventory_atomic</code> movements.
      </p>
    </div>
  );
}
