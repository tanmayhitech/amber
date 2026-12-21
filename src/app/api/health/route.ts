import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { logger } from '@/lib/observability/logger';

export const dynamic = 'force-dynamic';

/** Read-only health check — NEVER mutates stock or creates orders. */
export async function GET(): Promise<NextResponse> {
  const startedAt = Date.now();
  try {
    const hasSupabaseUrl = Boolean(process.env['NEXT_PUBLIC_SUPABASE_URL']);
    const hasServiceKey = Boolean(process.env['SUPABASE_SERVICE_ROLE_KEY']);
    if (!hasSupabaseUrl || !hasServiceKey) {
      return NextResponse.json(
        { status: 'degraded', db: 'unconfigured', latencyMs: Date.now() - startedAt },
        { status: 503 },
      );
    }

    const admin = createSupabaseAdminClient();
    const { error } = await admin.from('v_public_categories').select('id').limit(1);
    if (error) {
      logger.error('health.db_ping_failed', { message: error.message });
      return NextResponse.json(
        { status: 'degraded', db: 'error', latencyMs: Date.now() - startedAt },
        { status: 503 },
      );
    }

    return NextResponse.json(
      { status: 'ok', db: 'reachable', latencyMs: Date.now() - startedAt },
      { status: 200 },
    );
  } catch (err) {
    logger.error('health.exception', {
      message: err instanceof Error ? err.message : 'Unknown error',
    });
    return NextResponse.json(
      { status: 'degraded', db: 'unreachable', latencyMs: Date.now() - startedAt },
      { status: 503 },
    );
  }
}
