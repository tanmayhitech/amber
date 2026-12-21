import { describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { sha256Hex, verifyHmacSha256Hex } from '@/lib/payments/razorpay';
import crypto from 'node:crypto';

describe('razorpay HMAC verification', () => {
  it('accepts exact matching HMAC-SHA256 hex signatures and rejects tampering', () => {
    const secret = 'rzp_webhook_secret_test_123456';
    const payload = '{"event":"payment.captured"}';
    const sig = crypto.createHmac('sha256', secret).update(payload, 'utf8').digest('hex');

    expect(verifyHmacSha256Hex({ payload, signatureHex: sig, secret })).toBe(true);
    expect(verifyHmacSha256Hex({ payload: `${payload} `, signatureHex: sig, secret })).toBe(false);
    expect(verifyHmacSha256Hex({ payload, signatureHex: 'deadbeef', secret })).toBe(false);
    expect(verifyHmacSha256Hex({ payload, signatureHex: '', secret })).toBe(false);
  });

  it('produces deterministic SHA-256 hex digests', () => {
    expect(sha256Hex('gatimaan')).toBe(sha256Hex('gatimaan'));
    expect(sha256Hex('gatimaan')).toHaveLength(64);
  });
});
