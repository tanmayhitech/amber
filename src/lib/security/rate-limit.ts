import 'server-only';
import { getServerEnv } from '@/config/env';
import { AppError } from '@/lib/security/errors';

/**
 * Fail-closed Upstash Redis REST fixed/sliding-window rate limiter.
 * Uses pure fetch (zero heavy SDK bloat). Returns remaining quota or throws 429.
 */
export interface RateLimitPolicy {
  readonly prefix: string;
  readonly limit: number;
  readonly windowSeconds: number;
}

export const RATE_LIMITS = {
  orders: { prefix: 'rl:orders', limit: 8, windowSeconds: 60 },
  trackOrder: { prefix: 'rl:track', limit: 10, windowSeconds: 60 },
  couponValidate: { prefix: 'rl:coupon', limit: 12, windowSeconds: 60 },
  newsletter: { prefix: 'rl:news', limit: 5, windowSeconds: 300 },
  inquiries: { prefix: 'rl:inq', limit: 5, windowSeconds: 300 },
  razorpayOrder: { prefix: 'rl:rzp-ord', limit: 10, windowSeconds: 60 },
  razorpayVerify: { prefix: 'rl:rzp-ver', limit: 15, windowSeconds: 60 },
  health: { prefix: 'rl:health', limit: 60, windowSeconds: 60 },
} as const satisfies Record<string, RateLimitPolicy>;

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return headers.get('x-real-ip')?.trim() || 'unknown';
}

export async function enforceRateLimit(policy: RateLimitPolicy, identifier: string): Promise<void> {
  const env = getServerEnv();
  const bucket = Math.floor(Date.now() / 1000 / policy.windowSeconds);
  const key = `${policy.prefix}:${identifier}:${bucket}`;

  const response = await fetch(`${env.UPSTASH_REDIS_REST_URL}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, policy.windowSeconds + 1, 'NX'],
    ]),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new AppError('INTERNAL_ERROR', 'Rate limit service unavailable.', 503);
  }

  const results = (await response.json()) as ReadonlyArray<{ readonly result?: unknown }>;
  const count = Number(results[0]?.result ?? 0);
  if (!Number.isFinite(count) || count > policy.limit) {
    throw new AppError('RATE_LIMITED', 'Too many requests. Please try again shortly.', 429);
  }
}
