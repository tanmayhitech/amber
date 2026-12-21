import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  await requireAdminOrRedirect('catalog');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Homepage Media Blocks</h1>
      <p className="mt-2 text-sm text-muted">
        Update Hero C1 imagery, focal points (<code className="text-ink">focal_x</code>,{' '}
        <code className="text-ink">focal_y</code>), and poster assets via direct browser → Supabase
        Storage signed uploads.
      </p>
    </div>
  );
}
