import crypto from 'node:crypto';
import 'server-only';

/**
 * Signed guest order-tracking tokens using dedicated ORDER_TOKEN_SECRET.
 * Uses constant-time HMAC verification with Buffer.byteLength guard.
 */

export interface OrderTokenPayload {
  readonly orderId: string;
  readonly exp: number; // unix epoch seconds
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

export function createOrderToken(params: {
  readonly orderId: string;
  readonly secret: string;
  readonly ttlSeconds?: number;
}): string {
  const { orderId, secret, ttlSeconds = 60 * 60 * 24 * 30 } = params;
  if (secret.length < 32) {
    throw new Error('ORDER_TOKEN_SECRET must be at least 32 characters');
  }
  const payload: OrderTokenPayload = {
    orderId,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = signPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

export function verifyOrderToken(params: {
  readonly token: string;
  readonly secret: string;
  readonly nowEpochSeconds?: number;
}): OrderTokenPayload | null {
  const { token, secret, nowEpochSeconds = Math.floor(Date.now() / 1000) } = params;
  if (secret.length < 32) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const encoded = parts[0];
  const providedSig = parts[1];
  if (!encoded || !providedSig) return null;

  const expectedSig = signPayload(encoded, secret);
  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (Buffer.byteLength(a) !== Buffer.byteLength(b)) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;

  try {
    const raw: unknown = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (
      typeof raw !== 'object' ||
      raw === null ||
      !('orderId' in raw) ||
      !('exp' in raw) ||
      typeof raw.orderId !== 'string' ||
      typeof raw.exp !== 'number'
    ) {
      return null;
    }
    if (raw.exp <= nowEpochSeconds) return null;
    return { orderId: raw.orderId, exp: raw.exp };
  } catch {
    return null;
  }
}
