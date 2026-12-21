import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { getServerEnv } from '@/config/env';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { logger } from '@/lib/observability/logger';
import { errorResponse } from '@/lib/security/errors';

export const dynamic = 'force-dynamic';

function isValidCronSecret(authHeader: string | null, expectedSecret: string): boolean {
  if (!authHeader?.startsWith('Bearer ')) return false;
  const provided = authHeader.slice('Bearer '.length).trim();
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expectedSecret, 'utf8');
  if (Buffer.byteLength(a) !== Buffer.byteLength(b)) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Backup HTTP cron endpoint (primary schedule runs inside Supabase pg_cron every 15 min). */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const env = getServerEnv();
    if (!isValidCronSecret(req.headers.get('authorization'), env.CRON_SECRET)) {
      return NextResponse.json(
        { error: { code: 'UNAUTHENTICATED', message: 'Unauthorized.' } },
        { status: 401 },
      );
    }

    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.rpc('expire_pending_orders_atomic', { p_limit: 100 });
    if (error) {
      logger.error('cron.expire_failed', { message: error.message });
      return NextResponse.json(
        { error: { code: 'INTERNAL_ERROR', message: 'Expiry batch failed.' } },
        { status: 500 },
      );
    }

    const expiredCount = typeof data === 'number' ? data : 0;
    logger.info('cron.expire_ok', { expiredCount });
    return NextResponse.json({ expiredCount }, { status: 200 });
  } catch (err) {
    return errorResponse(err);
  }
}
