import { redirect } from 'next/navigation';
import 'server-only';
import type { StaffRole } from '@/lib/db/database.types';
import { createSupabaseServerClient } from '@/lib/db/server';
import { AppError } from '@/lib/security/errors';

const ROLE_RANK: Readonly<Record<StaffRole, number>> = {
  catalog: 1,
  ops: 2,
  owner: 3,
};

export interface VerifiedAdmin {
  readonly userId: string;
  readonly email: string;
  readonly role: StaffRole;
}

function isStaffRole(value: unknown): value is StaffRole {
  return value === 'owner' || value === 'ops' || value === 'catalog';
}

function roleSatisfies(actual: StaffRole, minimum: StaffRole): boolean {
  return ROLE_RANK[actual] >= ROLE_RANK[minimum];
}

/**
 * Verifies authenticated staff session for Route Handlers.
 * Enforces:
 * 1. Valid Supabase auth user (server-verified getUser, never trusting getSession alone)
 * 2. Confirmed email (`email_confirmed_at`)
 * 3. Not banned (`banned_until`)
 * 4. Server-controlled `app_metadata.role` meeting minimum RBAC rank
 * 5. AAL2 (TOTP MFA) when required in production
 */
export async function requireAdmin(
  minRole: StaffRole,
  options: { readonly requireMfa?: boolean } = {},
): Promise<VerifiedAdmin> {
  const { requireMfa = process.env.NODE_ENV === 'production' } = options;
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new AppError('UNAUTHENTICATED', 'Authentication required.', 401);
  }

  if (!user.email || !user.email_confirmed_at) {
    throw new AppError('FORBIDDEN', 'Staff email must be verified.', 403);
  }

  const bannedUntil = (user as { banned_until?: string | null }).banned_until ?? null;
  if (bannedUntil && new Date(bannedUntil).getTime() > Date.now()) {
    throw new AppError('FORBIDDEN', 'Account is suspended.', 403);
  }

  const roleValue: unknown = user.app_metadata?.['role'];
  if (!isStaffRole(roleValue) || !roleSatisfies(roleValue, minRole)) {
    throw new AppError('FORBIDDEN', 'Insufficient permissions.', 403);
  }

  if (requireMfa) {
    const { data: aalData, error: aalError } =
      await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aalError || aalData?.currentLevel !== 'aal2') {
      throw new AppError('FORBIDDEN', 'Two-factor authentication (TOTP) required.', 403);
    }
  }

  return {
    userId: user.id,
    email: user.email,
    role: roleValue,
  };
}

/**
 * Server Component guard for `/admin/(protected)/*` pages.
 * Redirects unauthenticated or unauthorized visitors cleanly to `/admin/login`.
 */
export async function requireAdminOrRedirect(minRole: StaffRole): Promise<VerifiedAdmin> {
  try {
    return await requireAdmin(minRole);
  } catch {
    redirect('/admin/login');
  }
}

export function canAccessAdminRoute(userRole: StaffRole, minRole: StaffRole): boolean {
  return roleSatisfies(userRole, minRole);
}
