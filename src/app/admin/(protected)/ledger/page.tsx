import { requireAdminOrRedirect } from '@/lib/auth/require-admin';

export const dynamic = 'force-dynamic';

export default async function AdminLedgerPage() {
  await requireAdminOrRedirect('owner');
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">GST Ledger Export</h1>
      <p className="mt-2 text-sm text-muted">
        Owner-only RFC 4180 export with spreadsheet formula neutralization (
        <code className="text-ink">= + - @ \t \r</code>).
      </p>
      <a
        href="/api/admin/ledger/export"
        className="mt-6 inline-flex h-10 items-center bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper"
      >
        Download GST CSV →
      </a>
    </div>
  );
}
