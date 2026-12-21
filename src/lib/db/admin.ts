import { createClient } from '@supabase/supabase-js';
import 'server-only';
import { getServerEnv } from '@/config/env';

/**
 * Service-role Supabase client strictly for server-side atomic RPC execution,
 * webhook capture, cron expiry, and RBAC-guarded admin mutations.
 *
 * NEVER import this module into Client Components or expose its key.
 */
export function createSupabaseAdminClient() {
  const env = getServerEnv();
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
