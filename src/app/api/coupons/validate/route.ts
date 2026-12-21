import { NextResponse, type NextRequest } from 'next/server';
import { couponValidateSchema } from '@/features/coupons/schema';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';

export const dynamic = 'force-dynamic';

/** Preview-only coupon check with uniform failure response (no existence oracle). */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.couponValidate, ip);

    const parsed = couponValidateSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Enter a valid coupon code.', 400);
    }

    const admin = createSupabaseAdminClient();
    const { data: coupon, error } = await admin
      .from('coupons')
      .select(
        'discount_type, discount_value, max_discount_paise, min_order_paise, usage_limit, used_count, starts_at, ends_at, is_active',
      )
      .ilike('code', parsed.data.code)
      .maybeSingle();

    const nowMs = Date.now();
    const invalid =
      error ||
      !coupon ||
      !coupon.is_active ||
      (coupon.starts_at && new Date(coupon.starts_at).getTime() > nowMs) ||
      (coupon.ends_at && new Date(coupon.ends_at).getTime() < nowMs) ||
      (coupon.usage_limit !== null && coupon.used_count >= coupon.usage_limit) ||
      parsed.data.subtotalPaise < coupon.min_order_paise;

    if (invalid) {
      return NextResponse.json(
        { valid: false, discountPaise: 0, message: 'Coupon is not eligible for this order.' },
        { status: 200 },
      );
    }

    let discountPaise =
      coupon.discount_type === 'percentage'
        ? Math.round((parsed.data.subtotalPaise * Number(coupon.discount_value)) / 100)
        : Number(coupon.discount_value);

    if (coupon.max_discount_paise !== null && discountPaise > Number(coupon.max_discount_paise)) {
      discountPaise = Number(coupon.max_discount_paise);
    }
    discountPaise = Math.min(discountPaise, parsed.data.subtotalPaise);

    return NextResponse.json({ valid: true, discountPaise }, { status: 200 });
  } catch (err) {
    return errorResponse(err);
  }
}
