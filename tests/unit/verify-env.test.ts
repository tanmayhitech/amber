import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const SCRIPT_PATH = path.resolve(process.cwd(), 'scripts/verify-env.mjs');

const ALL_PROD_KEYS = [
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
] as const;

function runVerifyEnv(overrides: Record<string, string>) {
  const cleanEnv: NodeJS.ProcessEnv = { ...process.env };
  delete cleanEnv['VERCEL_ENV'];
  delete cleanEnv['VERIFY_ENV_STRICT'];
  for (const key of ALL_PROD_KEYS) {
    delete cleanEnv[key];
  }
  Object.assign(cleanEnv, overrides);

  return spawnSync(process.execPath, [SCRIPT_PATH], {
    env: cleanEnv,
    encoding: 'utf8',
  });
}

describe('verify-env rollout gate', () => {
  it('allows pre-launch Vercel production showcase build when 0 service secrets exist', () => {
    const res = runVerifyEnv({ VERCEL_ENV: 'production' });
    expect(res.status).toBe(0);
    expect(res.stderr).toContain('Pre-launch showcase build');
  });

  it('allows pre-launch showcase build even if only NEXT_PUBLIC_SITE_URL is set', () => {
    const res = runVerifyEnv({
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://amber-headloozar-3024s-projects.vercel.app',
    });
    expect(res.status).toBe(0);
    expect(res.stderr).toContain('Pre-launch showcase build');
  });

  it('fails closed when production is partially configured (at least 1 secret set)', () => {
    const res = runVerifyEnv({
      VERCEL_ENV: 'production',
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
    });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('Missing required production env vars');
    expect(res.stderr).toContain('RAZORPAY_KEY_SECRET');
  });

  it('fails closed when VERIFY_ENV_STRICT=true and env vars are missing', () => {
    const res = runVerifyEnv({ VERIFY_ENV_STRICT: 'true' });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('Missing required production env vars');
  });

  it('rejects @gmail.com senders in strict production', () => {
    const fullProd = Object.fromEntries(ALL_PROD_KEYS.map((k) => [k, 'configured-test-value']));
    fullProd['RESEND_FROM_EMAIL'] = 'gatimaan@gmail.com';

    const res = runVerifyEnv({ VERCEL_ENV: 'production', ...fullProd });
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('RESEND_FROM_EMAIL must use a verified custom domain sender');
  });

  it('passes strict check when all 13 vars and verified sender domain are set', () => {
    const fullProd = Object.fromEntries(ALL_PROD_KEYS.map((k) => [k, 'configured-test-value']));
    fullProd['RESEND_FROM_EMAIL'] = 'orders@gatimaanindustries.com';

    const res = runVerifyEnv({ VERCEL_ENV: 'production', ...fullProd });
    expect(res.status).toBe(0);
    expect(res.stdout).toContain('All required production env vars present.');
  });
});
