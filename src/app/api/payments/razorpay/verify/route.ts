import { NextResponse, type NextRequest } from 'next/server';
import { getServerEnv } from '@/config/env';
import { razorpayVerifySchema } from '@/features/coupons/schema';
import { verifyOrderToken } from '@/lib/auth/order-token';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { sha256Hex, verifyHmacSha256Hex } from '@/lib/payments/razorpay';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';

export const dynamic = 'force-dynamic';

/** Client-callback verification sharing capture_payment_atomic with webhook. */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.razorpayVerify, ip);

    const parsed = razorpayVerifySchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Invalid payment verification payload.', 400);
    }

    const env = getServerEnv();
    const tokenPayload = verifyOrderToken({
      token: parsed.data.orderToken,
      secret: env.ORDER_TOKEN_SECRET,
    });
    if (!tokenPayload) {
      throw new AppError('FORBIDDEN', 'Invalid or expired order token.', 403);
    }

    const signedBody = `${parsed.data.razorpayOrderId}|${parsed.data.razorpayPaymentId}`;
    const valid = verifyHmacSha256Hex({
      payload: signedBody,
      signatureHex: parsed.data.razorpaySignature,
      secret: env.RAZORPAY_KEY_SECRET,
    });
    if (!valid) {
      throw new AppError('UNAUTHENTICATED', 'Invalid payment signature.', 401);
    }

    const admin = createSupabaseAdminClient();
    const { data: order } = await admin
      .from('orders')
      .select('id, total_paise')
      .eq('id', tokenPayload.orderId)
      .maybeSingle();

    if (!order) {
      throw new AppError('NOT_FOUND', 'Order not found.', 404);
    }

    const { data, error } = await admin.rpc('capture_payment_atomic', {
      p_order_id: order.id,
      p_event_id: `verify_${parsed.data.razorpayPaymentId}`,
      p_event_type: 'client.verify',
      p_provider_order_id: parsed.data.razorpayOrderId,
      p_provider_payment_id: parsed.data.razorpayPaymentId,
      p_razorpay_signature: parsed.data.razorpaySignature,
      p_amount_paise: Number(order.total_paise),
      p_currency: 'INR',
      p_method: null,
      p_payload_hash: sha256Hex(signedBody),
    });

    if (error) {
      throw new AppError('CONFLICT', 'Payment could not be finalized.', 409);
    }

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return errorResponse(err);
  }
}
