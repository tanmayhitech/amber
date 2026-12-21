import { NextResponse, type NextRequest } from 'next/server';
import { getServerEnv } from '@/config/env';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { logger } from '@/lib/observability/logger';
import { sha256Hex, verifyHmacSha256Hex } from '@/lib/payments/razorpay';

export const dynamic = 'force-dynamic';

interface RazorpayWebhookPayload {
  readonly event?: string;
  readonly payload?: {
    readonly payment?: {
      readonly entity?: {
        readonly id?: string;
        readonly order_id?: string;
        readonly amount?: number;
        readonly currency?: string;
        readonly method?: string;
        readonly notes?: { readonly internal_order_id?: string };
      };
    };
  };
}

/**
 * Webhook-first Razorpay handler:
 * - Reads raw text body BEFORE any JSON parse
 * - Verifies X-Razorpay-Signature via constant-time timingSafeEqual
 * - Deduplicates via webhook_events (event_id UNIQUE) -> always returns 200 on duplicate
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  const rawBody = await req.text();
  const signature = req.headers.get('x-razorpay-signature') ?? '';
  const eventId = req.headers.get('x-razorpay-event-id') ?? '';

  try {
    const env = getServerEnv();
    const isValid = verifyHmacSha256Hex({
      payload: rawBody,
      signatureHex: signature,
      secret: env.RAZORPAY_WEBHOOK_SECRET,
    });
    if (!isValid) {
      return NextResponse.json(
        { error: { code: 'UNAUTHENTICATED', message: 'Invalid signature.' } },
        { status: 401 },
      );
    }

    const parsed = JSON.parse(rawBody) as RazorpayWebhookPayload;
    if (parsed.event !== 'payment.captured') {
      return NextResponse.json({ received: true, ignored: true }, { status: 200 });
    }

    const entity = parsed.payload?.payment?.entity;
    const internalOrderId = entity?.notes?.internal_order_id;
    if (
      !entity?.id ||
      !entity.order_id ||
      !internalOrderId ||
      typeof entity.amount !== 'number' ||
      !entity.currency
    ) {
      logger.warn('razorpay.webhook_incomplete');
      return NextResponse.json({ received: true, skipped: true }, { status: 200 });
    }

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.rpc('capture_payment_atomic', {
      p_order_id: internalOrderId,
      p_event_id: eventId || `rzp_${entity.id}`,
      p_event_type: parsed.event,
      p_provider_order_id: entity.order_id,
      p_provider_payment_id: entity.id,
      p_razorpay_signature: signature,
      p_amount_paise: entity.amount,
      p_currency: entity.currency,
      p_method: entity.method ?? null,
      p_payload_hash: sha256Hex(rawBody),
    });

    if (error) {
      logger.error('razorpay.capture_failed', { message: error.message });
      return NextResponse.json(
        { error: { code: 'CONFLICT', message: 'Capture rejected.' } },
        { status: 409 },
      );
    }

    return NextResponse.json({ received: true, result: data }, { status: 200 });
  } catch (err) {
    logger.error('razorpay.webhook_error', {
      message: err instanceof Error ? err.message : 'Unknown error',
    });
    return NextResponse.json(
      { error: { code: 'INTERNAL_ERROR', message: 'Webhook error.' } },
      { status: 500 },
    );
  }
}
