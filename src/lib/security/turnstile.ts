import 'server-only';
import { getServerEnv } from '@/config/env';
import { AppError } from '@/lib/security/errors';

/**
 * Cloudflare Turnstile server-side token verification.
 * Fails closed when token is missing, invalid, or verification fails.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
): Promise<void> {
  if (!token || token.trim().length < 10) {
    throw new AppError('FORBIDDEN', 'Human verification required.', 403);
  }

  const env = getServerEnv();
  const form = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token.trim(),
    remoteip: remoteIp,
  });

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new AppError('INTERNAL_ERROR', 'Verification service unavailable.', 503);
  }

  const data = (await response.json()) as { readonly success?: boolean };
  if (data.success !== true) {
    throw new AppError('FORBIDDEN', 'Human verification failed. Please retry.', 403);
  }
}
