import { describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { createOrderToken, verifyOrderToken } from '@/lib/auth/order-token';

const SECRET_A = 'a'.repeat(40);
const SECRET_B = 'b'.repeat(40);

describe('order-token', () => {
  it('creates and verifies a valid signed order token', () => {
    const token = createOrderToken({
      orderId: 'ord_01JXYZ123456',
      secret: SECRET_A,
      ttlSeconds: 3600,
    });
    const verified = verifyOrderToken({ token, secret: SECRET_A });
    expect(verified?.orderId).toBe('ord_01JXYZ123456');
    expect(verified?.exp).toBeGreaterThan(Math.floor(Date.now() / 1000));
  });

  it('rejects short secrets on both create and verify', () => {
    expect(() => createOrderToken({ orderId: 'ord_1', secret: 'too-short' })).toThrow();
    expect(verifyOrderToken({ token: 'abc.def', secret: 'too-short' })).toBeNull();
  });

  it('rejects tokens signed with a different secret', () => {
    const token = createOrderToken({ orderId: 'ord_1', secret: SECRET_A });
    expect(verifyOrderToken({ token, secret: SECRET_B })).toBeNull();
  });

  it('rejects tampered payloads or signatures and malformed tokens', () => {
    const token = createOrderToken({ orderId: 'ord_1', secret: SECRET_A });
    const [encoded, sig] = token.split('.');
    expect(verifyOrderToken({ token: `${encoded}.tampered`, secret: SECRET_A })).toBeNull();
    expect(
      verifyOrderToken({
        token: `${Buffer.from('{"orderId":"ord_2","exp":9999999999}').toString('base64url')}.${sig}`,
        secret: SECRET_A,
      }),
    ).toBeNull();
    expect(verifyOrderToken({ token: 'not-a-valid-token', secret: SECRET_A })).toBeNull();
    expect(verifyOrderToken({ token: 'a.b.c', secret: SECRET_A })).toBeNull();
  });

  it('rejects expired tokens', () => {
    const now = Math.floor(Date.now() / 1000);
    const token = createOrderToken({ orderId: 'ord_1', secret: SECRET_A, ttlSeconds: 60 });
    expect(
      verifyOrderToken({
        token,
        secret: SECRET_A,
        nowEpochSeconds: now + 120,
      }),
    ).toBeNull();
  });
});
