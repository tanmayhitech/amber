import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminInquiriesPage() {
  await requireAdminOrRedirect('ops');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Trade &amp; Bulk Inquiries</h1>
      <p className="mt-2 text-sm text-muted">
        Review dealer, technical, and GST bulk quote requests submitted via{' '}
        <code className="text-ink">/contact#bulk</code>.
      </p>
    </div>
  );
}
