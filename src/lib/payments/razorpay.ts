import crypto from 'node:crypto';
import 'server-only';
import { getServerEnv } from '@/config/env';
import { AppError } from '@/lib/security/errors';

/**
 * Server-only Razorpay helpers.
 * - Constant-time HMAC-SHA256 verification using Buffer.byteLength guard.
 * - Pure fetch order creation (zero bloated SDK).
 */

export function verifyHmacSha256Hex(params: {
  readonly payload: string;
  readonly signatureHex: string;
  readonly secret: string;
}): boolean {
  const { payload, signatureHex, secret } = params;
  if (!signatureHex || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(payload, 'utf8').digest('hex');
  const providedBuf = Buffer.from(signatureHex, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (Buffer.byteLength(providedBuf) !== Buffer.byteLength(expectedBuf)) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function sha256Hex(input: string): string {
  return crypto.createHash('sha256').update(input, 'utf8').digest('hex');
}

export interface RazorpayOrderResponse {
  readonly id: string;
  readonly amount: number;
  readonly currency: string;
  readonly status: string;
  readonly receipt: string;
}

export async function createRazorpayOrder(params: {
  readonly amountPaise: number;
  readonly receipt: string;
  readonly notes: Readonly<Record<string, string>>;
}): Promise<RazorpayOrderResponse> {
  const env = getServerEnv();
  const keyId = env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  if (!keyId) {
    throw new AppError('INTERNAL_ERROR', 'Payment gateway key ID is not configured.', 500);
  }

  const auth = Buffer.from(`${keyId}:${env.RAZORPAY_KEY_SECRET}`).toString('base64');
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: params.amountPaise,
      currency: 'INR',
      receipt: params.receipt,
      notes: params.notes,
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new AppError('INTERNAL_ERROR', 'Could not initialize payment order.', 502);
  }

  return (await response.json()) as RazorpayOrderResponse;
}
