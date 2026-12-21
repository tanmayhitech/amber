import { z } from 'zod';

/**
 * Zod-validated environment configuration.
 * - NO fallback Supabase URLs, NO rzp_test_ fallbacks, NO sandbox Resend redirects.
 * - In production runtime/build, missing required keys fail fast.
 * - Read lazily via getters so unit tests can import pure modules without prod secrets.
 */

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().min(8).optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(8).optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
});

const serverEnvSchema = publicEnvSchema.extend({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
  ORDER_TOKEN_SECRET: z.string().min(32),
  CRON_SECRET: z.string().min(24),
  RAZORPAY_KEY_SECRET: z.string().min(8),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(8),
  RESEND_API_KEY: z.string().min(8),
  RESEND_FROM_EMAIL: z
    .string()
    .email()
    .refine(
      (email) => !email.toLowerCase().endsWith('@gmail.com') && !email.includes('resend.dev'),
      'RESEND_FROM_EMAIL must use a verified custom domain sender',
    ),
  UPSTASH_REDIS_REST_URL: z.string().url(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(10),
  TURNSTILE_SECRET_KEY: z.string().min(8),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedPublicEnv: PublicEnv | null = null;
let cachedServerEnv: ServerEnv | null = null;

export function getPublicEnv(): PublicEnv {
  if (cachedPublicEnv) return cachedPublicEnv;
  const parsed = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env['NEXT_PUBLIC_SITE_URL'],
    NEXT_PUBLIC_SUPABASE_URL: process.env['NEXT_PUBLIC_SUPABASE_URL'],
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env['NEXT_PUBLIC_SUPABASE_ANON_KEY'],
    NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env['NEXT_PUBLIC_RAZORPAY_KEY_ID'],
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env['NEXT_PUBLIC_TURNSTILE_SITE_KEY'],
    NEXT_PUBLIC_SENTRY_DSN: process.env['NEXT_PUBLIC_SENTRY_DSN'],
  });
  if (!parsed.success) {
    const missing = parsed.error.issues.map((i) => i.path.join('.')).join(', ');
    throw new Error(`Invalid public environment variables: ${missing}`);
  }
  cachedPublicEnv = parsed.data;
  return cachedPublicEnv;
}

export function getServerEnv(): ServerEnv {
  if (typeof window !== 'undefined') {
    throw new Error('getServerEnv() cannot be called in the browser');
  }
  if (cachedServerEnv) return cachedServerEnv;
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const missing = parsed.error.issues.map((i) => i.path.join('.')).join(', ');
    throw new Error(`Invalid server environment variables: ${missing}`);
  }
  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}
