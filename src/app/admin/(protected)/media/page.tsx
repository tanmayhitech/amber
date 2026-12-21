import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  await requireAdminOrRedirect('catalog');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Homepage Media Blocks</h1>
      <p className="mt-2 text-sm text-muted">
        Update Hero C1 imagery, focal points (`focal_x`, `focal_y`), and poster assets via direct
        browser → Supabase Storage signed uploads.
      </p>
    </div>
  );
}
