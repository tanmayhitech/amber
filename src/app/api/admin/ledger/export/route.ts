import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/require-admin';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { serializeCsvRows } from '@/lib/security/csv';
import { AppError, errorResponse } from '@/lib/security/errors';

export const dynamic = 'force-dynamic';

/** Owner-only GST ledger export using RFC 4180 + formula-injection neutralization. */
export async function GET(): Promise<NextResponse> {
  try {
    await requireAdmin('owner');

    const admin = createSupabaseAdminClient();
    const { data: orders, error } = await admin
      .from('orders')
      .select(
        'order_number, invoice_number, status, customer_name, customer_gstin, place_of_supply_state, subtotal_paise, discount_paise, shipping_paise, cgst_paise, sgst_paise, igst_paise, total_paise, created_at',
      )
      .order('created_at', { ascending: false })
      .limit(1000);

    if (error) {
      throw new AppError('INTERNAL_ERROR', 'Could not export ledger.', 500);
    }

    const csv = serializeCsvRows(
      [
        'order_number',
        'invoice_number',
        'status',
        'customer_name',
        'customer_gstin',
        'place_of_supply_state',
        'subtotal_inr',
        'discount_inr',
        'shipping_inr',
        'cgst_inr',
        'sgst_inr',
        'igst_inr',
        'total_inr',
        'created_at',
      ],
      (orders ?? []).map((o) => [
        o.order_number,
        o.invoice_number ?? '',
        o.status,
        o.customer_name,
        o.customer_gstin ?? '',
        o.place_of_supply_state,
        (Number(o.subtotal_paise) / 100).toFixed(2),
        (Number(o.discount_paise) / 100).toFixed(2),
        (Number(o.shipping_paise) / 100).toFixed(2),
        (Number(o.cgst_paise) / 100).toFixed(2),
        (Number(o.sgst_paise) / 100).toFixed(2),
        (Number(o.igst_paise) / 100).toFixed(2),
        (Number(o.total_paise) / 100).toFixed(2),
        o.created_at,
      ]),
    );

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="gatimaan-gst-ledger.csv"',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return errorResponse(err);
  }
}
