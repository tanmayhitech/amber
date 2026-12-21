import { NextResponse } from 'next/server';

export type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'INTERNAL_ERROR';

const STATUS_BY_CODE: Readonly<Record<AppErrorCode, number>> = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
};

export class AppError extends Error {
  public readonly code: AppErrorCode;
  public readonly status: number;
  public readonly expose: boolean;

  constructor(
    code: AppErrorCode,
    message: string,
    statusOrOptions?: number | { expose?: boolean; status?: number; cause?: unknown },
  ) {
    const opts =
      typeof statusOrOptions === 'number' ? { status: statusOrOptions } : statusOrOptions;
    super(message, opts?.cause !== undefined ? { cause: opts.cause } : undefined);
    this.name = 'AppError';
    this.code = code;
    this.status = opts?.status ?? STATUS_BY_CODE[code];
    this.expose = opts?.expose ?? code !== 'INTERNAL_ERROR';
  }
}

export function toPublicErrorPayload(err: unknown): {
  readonly status: number;
  readonly body: { readonly error: { readonly code: AppErrorCode; readonly message: string } };
} {
  if (err instanceof AppError) {
    return {
      status: err.status,
      body: {
        error: {
          code: err.code,
          message: err.expose ? err.message : 'Something went wrong. Please try again.',
        },
      },
    };
  }
  return {
    status: 500,
    body: {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    },
  };
}

export function errorResponse(err: unknown): NextResponse {
  const payload = toPublicErrorPayload(err);
  return NextResponse.json(payload.body, { status: payload.status });
}
