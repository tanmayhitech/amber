import { NextResponse, type NextRequest } from 'next/server';
import { COMMERCE_CONFIG } from '@/config/commerce';
import { getServerEnv } from '@/config/env';
import { calculateShippingPaise } from '@/features/cart/pricing';
import { createOrderSchema } from '@/features/checkout/schema';
import { createOrderToken } from '@/lib/auth/order-token';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';
import { verifyTurnstileToken } from '@/lib/security/turnstile';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const idempotencyKey = req.headers.get('idempotency-key')?.trim();
    if (!idempotencyKey || idempotencyKey.length < 8 || idempotencyKey.length > 128) {
      throw new AppError('VALIDATION_ERROR', 'Valid Idempotency-Key header is required.', 400);
    }

    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.orders, ip);

    const parsed = createOrderSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Please check your order details.', 400);
    }

    await verifyTurnstileToken(parsed.data.turnstileToken, ip);

    const admin = createSupabaseAdminClient();
    const variantIds = [...new Set(parsed.data.items.map((i) => i.variantId))];
    const { data: variants, error: varErr } = await admin
      .from('v_public_variants')
      .select('id, price_paise, shipping_weight_grams')
      .in('id', variantIds);

    if (varErr || !variants || variants.length !== variantIds.length) {
      throw new AppError('CONFLICT', 'One or more items are no longer available.', 409);
    }

    const qtyMap = new Map<string, number>();
    for (const item of parsed.data.items) {
      qtyMap.set(item.variantId, (qtyMap.get(item.variantId) ?? 0) + item.quantity);
    }

    let previewSubtotal = 0;
    let totalWeightGrams = 0;
    for (const v of variants) {
      const qty = qtyMap.get(v.id as string) ?? 0;
      previewSubtotal += Number(v.price_paise) * qty;
      totalWeightGrams += Number(v.shipping_weight_grams) * qty;
    }

    const shippingPaise = calculateShippingPaise(previewSubtotal, totalWeightGrams);
    const { data, error } = await admin.rpc('create_order_atomic', {
      p_idempotency_key: idempotencyKey,
      p_customer_name: parsed.data.customerName,
      p_customer_email: parsed.data.customerEmail,
      p_customer_phone: parsed.data.customerPhone,
      p_customer_gstin: parsed.data.customerGstin || null,
      p_shipping_address: parsed.data.shippingAddress,
      p_place_of_supply_state: parsed.data.shippingAddress.stateCode,
      p_items: parsed.data.items.map((i) => ({ variant_id: i.variantId, quantity: i.quantity })),
      p_coupon_code: parsed.data.couponCode ?? null,
      p_shipping_paise: shippingPaise,
      p_expiry_minutes: COMMERCE_CONFIG.orderExpiryMinutes,
      p_seller_state_code: COMMERCE_CONFIG.indianGstStateCodeSeller,
      p_gst_inclusive: COMMERCE_CONFIG.gstInclusivePricing,
    });

    if (error || !data) {
      throw new AppError('CONFLICT', 'Could not place order. Check stock or coupon.', 409);
    }

    const result = data as { readonly order_id: string; readonly order_number: string };
    const env = getServerEnv();
    const orderToken = createOrderToken({
      orderId: result.order_id,
      secret: env.ORDER_TOKEN_SECRET,
    });

    return NextResponse.json({ ...result, orderToken }, { status: 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
