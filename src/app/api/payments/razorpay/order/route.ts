import { NextResponse, type NextRequest } from 'next/server';
import { getServerEnv } from '@/config/env';
import { razorpayOrderCreateSchema } from '@/features/coupons/schema';
import { verifyOrderToken } from '@/lib/auth/order-token';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { createRazorpayOrder } from '@/lib/payments/razorpay';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';

export const dynamic = 'force-dynamic';

/** Creates Razorpay order strictly from server DB `total_paise` (ignores client amounts). */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.razorpayOrder, ip);

    const parsed = razorpayOrderCreateSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Valid order token required.', 400);
    }

    const env = getServerEnv();
    const tokenPayload = verifyOrderToken({
      token: parsed.data.orderToken,
      secret: env.ORDER_TOKEN_SECRET,
    });
    if (!tokenPayload) {
      throw new AppError('FORBIDDEN', 'Invalid or expired order token.', 403);
    }

    const admin = createSupabaseAdminClient();
    const { data: order, error } = await admin
      .from('orders')
      .select('id, order_number, status, total_paise, currency')
      .eq('id', tokenPayload.orderId)
      .maybeSingle();

    if (error || !order) {
      throw new AppError('NOT_FOUND', 'Order not found.', 404);
    }
    if (order.status !== 'pending') {
      throw new AppError('CONFLICT', 'Order is no longer awaiting payment.', 409);
    }

    const rzpOrder = await createRazorpayOrder({
      amountPaise: Number(order.total_paise),
      receipt: String(order.order_number),
      notes: { internal_order_id: String(order.id) },
    });

    await admin.from('payment_transactions').insert({
      order_id: order.id,
      provider: 'razorpay',
      provider_order_id: rzpOrder.id,
      amount_paise: order.total_paise,
      currency: 'INR',
      status: 'created',
    });

    return NextResponse.json(
      {
        razorpayOrderId: rzpOrder.id,
        amountPaise: rzpOrder.amount,
        currency: rzpOrder.currency,
        keyId: env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? null,
      },
      { status: 200 },
    );
  } catch (err) {
    return errorResponse(err);
  }
}
