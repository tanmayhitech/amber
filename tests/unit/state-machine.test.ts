import { describe, expect, it } from 'vitest';
import {
  assertOrderTransition,
  canTransitionOrderStatus,
  requiresReturnFlow,
} from '@/features/orders/state-machine';

describe('order state machine', () => {
  it('allows valid forward lifecycle transitions', () => {
    expect(canTransitionOrderStatus('pending', 'paid')).toBe(true);
    expect(canTransitionOrderStatus('pending', 'expired')).toBe(true);
    expect(canTransitionOrderStatus('paid', 'packed')).toBe(true);
    expect(canTransitionOrderStatus('packed', 'shipped')).toBe(true);
    expect(canTransitionOrderStatus('shipped', 'delivered')).toBe(true);
    expect(canTransitionOrderStatus('shipped', 'rto')).toBe(true);
    expect(canTransitionOrderStatus('delivered', 'returned')).toBe(true);
    expect(canTransitionOrderStatus('returned', 'refunded')).toBe(true);
  });

  it('blocks cancelling shipped or delivered orders directly', () => {
    expect(canTransitionOrderStatus('shipped', 'cancelled')).toBe(false);
    expect(canTransitionOrderStatus('delivered', 'cancelled')).toBe(false);
    expect(() => assertOrderTransition('delivered', 'cancelled')).toThrow();
    expect(requiresReturnFlow('shipped')).toBe(true);
    expect(requiresReturnFlow('delivered')).toBe(true);
    expect(requiresReturnFlow('pending')).toBe(false);
  });

  it('treats expired and refunded as terminal states', () => {
    expect(canTransitionOrderStatus('expired', 'paid')).toBe(false);
    expect(canTransitionOrderStatus('refunded', 'paid')).toBe(false);
  });
});
