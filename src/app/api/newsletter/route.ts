import { NextResponse, type NextRequest } from 'next/server';
import { newsletterSchema } from '@/features/coupons/schema';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';
import { enforceRateLimit, extractClientIp, RATE_LIMITS } from '@/lib/security/rate-limit';
import { verifyTurnstileToken } from '@/lib/security/turnstile';

export const dynamic = 'force-dynamic';

/** Inserts unique lowercase email; flags `welcomeQueued` strictly on first insert. */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const ip = extractClientIp(req.headers);
    await enforceRateLimit(RATE_LIMITS.newsletter, ip);

    const parsed = newsletterSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Enter a valid email address.', 400);
    }

    await verifyTurnstileToken(parsed.data.turnstileToken, ip);

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .from('newsletter_subscribers')
      .upsert(
        { email: parsed.data.email.toLowerCase(), source: parsed.data.source },
        { onConflict: 'email', ignoreDuplicates: true },
      )
      .select('id')
      .maybeSingle();

    if (error) {
      throw new AppError('INTERNAL_ERROR', 'Could not save subscription.', 500);
    }

    const isNewInsert = Boolean(data?.id);
    // Phase 6 wires Resend React Email welcome dispatch strictly when isNewInsert === true.
    return NextResponse.json({ subscribed: true, isNewInsert }, { status: 200 });
  } catch (err) {
    return errorResponse(err);
  }
}
