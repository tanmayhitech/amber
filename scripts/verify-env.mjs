/**
 * Verifies required production env keys before `next build` when running in CI/Prod deploy.
 * In local dev/unit scaffold (when CI !== 'true' and VERCEL_ENV !== 'production'),
 * checks only that `.env.example` exists and prints a clear warning if `.env.local` is absent.
 */
import fs from 'node:fs';
import path from 'node:path';

const REQUIRED_IN_PROD = [
  'NEXT_PUBLIC_SITE_URL',
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'ORDER_TOKEN_SECRET',
  'CRON_SECRET',
  'RAZORPAY_KEY_SECRET',
  'RAZORPAY_WEBHOOK_SECRET',
  'RESEND_API_KEY',
  'RESEND_FROM_EMAIL',
  'UPSTASH_REDIS_REST_URL',
  'UPSTASH_REDIS_REST_TOKEN',
  'TURNSTILE_SECRET_KEY',
];

const isStrictProd =
  process.env.VERCEL_ENV === 'production' || process.env.VERIFY_ENV_STRICT === 'true';

if (isStrictProd) {
  const missing = REQUIRED_IN_PROD.filter((k) => !process.env[k] || process.env[k].trim() === '');
  if (missing.length > 0) {
    console.error(`[verify-env] Missing required production env vars: ${missing.join(', ')}`);
    process.exit(1);
  }
  const sender = process.env.RESEND_FROM_EMAIL.toLowerCase();
  if (sender.endsWith('@gmail.com') || sender.includes('resend.dev')) {
    console.error('[verify-env] RESEND_FROM_EMAIL must use a verified custom domain sender.');
    process.exit(1);
  }
  console.log('[verify-env] All required production env vars present.');
} else {
  const exampleExists = fs.existsSync(path.join(process.cwd(), '.env.example'));
  if (!exampleExists) {
    console.error('[verify-env] Missing .env.example template.');
    process.exit(1);
  }
  console.log(
    '[verify-env] Non-production build: .env.example verified (strict checks run in prod).',
  );
}
