import { NextResponse, type NextRequest } from 'next/server';
import { inquirySchema } from '@/features/coupons/schema';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';
import { verifyTurnstileToken } from '@/lib/security/turnstile';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.inquiries, ip);

    const parsed = inquirySchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Please complete all required inquiry fields.', 400);
    }

    await verifyTurnstileToken(parsed.data.turnstileToken, ip);

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from('inquiries')
      .insert({
        inquiry_type: parsed.data.inquiryType,
        full_name: parsed.data.fullName,
        company_name: parsed.data.companyName ?? null,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        city: parsed.data.city ?? null,
        gstin: parsed.data.gstin || null,
        message: parsed.data.message,
      })
      .select('id')
      .single();

    if (error || !data) {
      throw new AppError('INTERNAL_ERROR', 'Could not submit inquiry. Please try again.', 500);
    }

    return NextResponse.json({ inquiryId: data.id, received: true }, { status: 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
