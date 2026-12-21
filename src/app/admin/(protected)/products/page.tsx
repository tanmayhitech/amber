import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  await requireAdminOrRedirect('catalog');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Products &amp; Stock</h1>
      <p className="mt-2 text-sm text-muted">
        Manage SKUs, `lead_time_days`, `hsn_code`, `gst_rate_bps`, presigned Supabase Storage image
        uploads (`/api/admin/uploads/presign`), and safe `adjust_inventory_atomic` movements.
      </p>
    </div>
  );
}
