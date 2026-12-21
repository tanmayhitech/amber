import type { OrderStatus } from '@/lib/db/database.types';

/**
 * SINGLE SOURCE OF TRUTH — Order & Payment State Machine (matches docs/DATABASE.md).
 * Never bypass with ad-hoc status updates. Shipped/delivered orders must go through
 * process_return_atomic (rto / returned), never cancel_order_atomic.
 */

const ALLOWED_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  pending: ['paid', 'expired', 'cancelled'],
  paid: ['packed', 'cancelled'],
  packed: ['shipped', 'cancelled'],
  shipped: ['delivered', 'rto'],
  delivered: ['returned'],
  rto: ['refunded'],
  returned: ['refunded'],
  cancelled: ['refunded'],
  expired: [],
  refunded: [],
};

export function canTransitionOrderStatus(from: OrderStatus, to: OrderStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function assertOrderTransition(from: OrderStatus, to: OrderStatus): void {
  if (!canTransitionOrderStatus(from, to)) {
    throw new Error(`Invalid order status transition: ${from} -> ${to}`);
  }
}

export function requiresReturnFlow(status: OrderStatus): boolean {
  return status === 'shipped' || status === 'delivered';
}

export const ORDER_STATUS_LABELS: Readonly<Record<OrderStatus, string>> = {
  pending: 'Awaiting Payment',
  paid: 'Paid',
  packed: 'Packed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  rto: 'Courier RTO',
  returned: 'Returned',
  cancelled: 'Cancelled',
  expired: 'Expired',
  refunded: 'Refunded',
};
