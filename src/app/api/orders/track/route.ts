import { NextResponse, type NextRequest } from 'next/server';
import { getServerEnv } from '@/config/env';
import { trackOrderSchema } from '@/features/checkout/schema';
import { verifyOrderToken } from '@/lib/auth/order-token';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';
import { verifyTurnstileToken } from '@/lib/security/turnstile';

export const dynamic = 'force-dynamic';

const UNIFORM_NOT_FOUND_MSG = 'We could not find an order matching those details.';

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.trackOrder, ip);

    const parsed = trackOrderSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Enter a valid order number and email.', 400);
    }

    await verifyTurnstileToken(parsed.data.turnstileToken, ip);

    const admin = createSupabaseAdminClient();
    const env = getServerEnv();
    let orderId: string | null = null;

    if (parsed.data.orderToken) {
      const payload = verifyOrderToken({
        token: parsed.data.orderToken,
        secret: env.ORDER_TOKEN_SECRET,
      });
      if (!payload) {
        throw new AppError('NOT_FOUND', UNIFORM_NOT_FOUND_MSG, 404);
      }
      orderId = payload.orderId;
    }

    let query = admin
      .from('orders')
      .select(
        'order_number, status, total_paise, currency, invoice_number, created_at, paid_at, packed_at, shipped_at, delivered_at',
      );

    if (orderId) {
      query = query.eq('id', orderId);
    } else if (parsed.data.orderNumber && parsed.data.email) {
      query = query
        .eq('order_number', parsed.data.orderNumber.toUpperCase())
        .eq('customer_email', parsed.data.email.toLowerCase());
    } else {
      throw new AppError('NOT_FOUND', UNIFORM_NOT_FOUND_MSG, 404);
    }

    const { data: order, error } = await query.maybeSingle();
    if (error || !order) {
      throw new AppError('NOT_FOUND', UNIFORM_NOT_FOUND_MSG, 404);
    }

    return NextResponse.json({ order }, { status: 200 });
  } catch (err) {
    return errorResponse(err);
  }
}
