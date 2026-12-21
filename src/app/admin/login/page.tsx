import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { BRAND_CONFIG } from '@/config/brand';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-5 py-12">
      <div className="w-full max-w-md border border-line bg-white p-8">
        <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
          {BRAND_CONFIG.name} · Staff Portal
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink">Admin Sign In</h1>
        <p className="mt-1 text-xs text-muted">
          Requires an authorized <code className="text-ink">app_metadata.role</code> staff account
          with TOTP MFA in production.
        </p>
        <AdminLoginForm />
      </div>
    </main>
  );
}
