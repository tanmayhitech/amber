import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminCouponsPage() {
  await requireAdminOrRedirect('ops');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Coupons &amp; Promotions</h1>
      <p className="mt-2 text-sm text-muted">
        Case-insensitive coupon rules enforced inside{' '}
        <code className="text-ink">create_order_atomic</code>. Zero public redeem endpoint.
      </p>
    </div>
  );
}
