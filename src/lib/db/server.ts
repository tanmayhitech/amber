import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import 'server-only';
import { getPublicEnv } from '@/config/env';

/**
 * Server Component / Route Handler Supabase client using SSR cookies + anon key.
 * Enforces Row Level Security for the current visitor or authenticated user.
 */
export async function createSupabaseServerClient() {
  const env = getPublicEnv();
  const cookieStore = await cookies();

  return createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component where cookies cannot be mutated directly.
          // Session refresh occurs in src/proxy.ts or Route Handlers.
        }
      },
    },
  });
}
