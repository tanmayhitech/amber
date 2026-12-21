import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { presignUploadSchema } from '@/features/catalog/schema';
import { requireAdmin } from '@/lib/auth/require-admin';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { AppError, errorResponse } from '@/lib/security/errors';

export const dynamic = 'force-dynamic';

const EXT_BY_MIME: Readonly<Record<string, string>> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

/** Generates signed direct browser->Supabase Storage upload URL (never base64 via Vercel). */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    await requireAdmin('catalog');

    const parsed = presignUploadSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new AppError('VALIDATION_ERROR', 'Unsupported file type or exceeds 5 MB limit.', 400);
    }

    const ext = EXT_BY_MIME[parsed.data.contentType] ?? 'bin';
    const objectPath = `${parsed.data.folder}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.storage
      .from('catalog-media')
      .createSignedUploadUrl(objectPath);

    if (error || !data) {
      throw new AppError('INTERNAL_ERROR', 'Could not issue upload URL.', 500);
    }

    return NextResponse.json(
      { path: objectPath, signedUrl: data.signedUrl, token: data.token },
      { status: 200 },
    );
  } catch (err) {
    return errorResponse(err);
  }
}
