/**
 * Verifies required production env keys before `next build`.
 *
 * Security / Rollout Policy:
 * - Strict checks ALWAYS run when `VERIFY_ENV_STRICT === 'true'` OR when
 *   `VERCEL_ENV === 'production'` has at least 1 commerce/service key set
 *   (prevents half-configured live checkout, DB, or auth deployments).
 * - When `VERCEL_ENV === 'production'` has 0 service keys configured yet
 *   (pre-launch storefront showcase), verifies `.env.example` and allows the UI
 *   build while runtime `/api/*` and `/admin/*` remain fail-closed via `getServerEnv()`.
 */
import fs from 'node:fs';
import path from 'node:path';

const PROD_SECRET_KEYS = [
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

const REQUIRED_IN_PROD = ['NEXT_PUBLIC_SITE_URL', ...PROD_SECRET_KEYS];

const hasValue = (key) => Boolean(process.env[key] && process.env[key].trim() !== '');
const configuredSecretCount = PROD_SECRET_KEYS.filter(hasValue).length;

const isVercelProd = process.env.VERCEL_ENV === 'production';
const forceStrict = process.env.VERIFY_ENV_STRICT === 'true';
const isStrictProd = forceStrict || (isVercelProd && configuredSecretCount > 0);

if (isStrictProd) {
  const missing = REQUIRED_IN_PROD.filter((k) => !hasValue(k));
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
  if (isVercelProd) {
    console.warn(
      '[verify-env] Pre-launch showcase build (0 commerce secrets set): storefront UI enabled; transactional /api/* & /admin/* routes stay fail-closed via getServerEnv(). Set VERIFY_ENV_STRICT=true before go-live.',
    );
  } else {
    console.log(
      '[verify-env] Non-production build: .env.example verified (strict checks run on go-live).',
    );
  }
}
