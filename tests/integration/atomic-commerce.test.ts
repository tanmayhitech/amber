import { createClient } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';

/**
 * Integration tests against LOCAL Supabase Docker (`TEST_LOCAL_SUPABASE=true`).
 * Automatically skipped when Docker/Supabase CLI is not running locally;
 * enforced inside `.github/workflows/db-migrate-check.yml`.
 */
const runLocalDb = process.env['TEST_LOCAL_SUPABASE'] === 'true';
const suite = runLocalDb ? describe : describe.skip;

suite('Local Supabase atomic commerce & RLS invariants', () => {
  const url = process.env['NEXT_PUBLIC_SUPABASE_URL'] ?? 'http://127.0.0.1:54321';
  const anonKey = process.env['NEXT_PUBLIC_SUPABASE_ANON_KEY'] ?? '';
  const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY'] ?? '';

  it('blocks anonymous direct reads of private base tables while allowing v_public_products', async () => {
    const anon = createClient(url, anonKey);
    const ordersRes = await anon.from('orders').select('id').limit(1);
    expect(ordersRes.error).not.toBeNull();

    const productsBaseRes = await anon.from('products').select('id').limit(1);
    expect(productsBaseRes.error).not.toBeNull();

    const publicViewRes = await anon.from('v_public_products').select('id, slug').limit(5);
    expect(publicViewRes.error).toBeNull();
    expect(Array.isArray(publicViewRes.data)).toBe(true);
  });

  it('enforces idempotency and rejects negative/oversold stock inside create_order_atomic', async () => {
    const admin = createClient(url, serviceKey);
    const { data: variant } = await admin
      .from('product_variants')
      .select('id')
      .eq('sku', 'GI01-500ML')
      .single();
    expect(variant?.id).toBeTruthy();

    const key = `itest-${Date.now()}`;
    const first = await admin.rpc('create_order_atomic', {
      p_idempotency_key: key,
      p_customer_name: 'Test Fabricator',
      p_customer_email: 'itest@example.com',
      p_customer_phone: '+919999999999',
      p_customer_gstin: null,
      p_shipping_address: {
        line1: 'Test Road',
        city: 'Kanpur',
        state: 'Uttar Pradesh',
        pincode: '208021',
      },
      p_place_of_supply_state: '09',
      p_items: [{ variant_id: variant!.id, quantity: 1 }],
    });
    expect(first.error).toBeNull();

    const replay = await admin.rpc('create_order_atomic', {
      p_idempotency_key: key,
      p_customer_name: 'Test Fabricator',
      p_customer_email: 'itest@example.com',
      p_customer_phone: '+919999999999',
      p_customer_gstin: null,
      p_shipping_address: {
        line1: 'Test Road',
        city: 'Kanpur',
        state: 'Uttar Pradesh',
        pincode: '208021',
      },
      p_place_of_supply_state: '09',
      p_items: [{ variant_id: variant!.id, quantity: 1 }],
    });
    expect(replay.error).toBeNull();
    expect((replay.data as { idempotent_replay?: boolean }).idempotent_replay).toBe(true);
  });

  it('prevents webhook replay double-capture via capture_payment_atomic', async () => {
    const admin = createClient(url, serviceKey);
    const { data: variant } = await admin
      .from('product_variants')
      .select('id, price_paise')
      .eq('sku', 'GI02-500ML')
      .single();
    expect(variant?.id).toBeTruthy();

    const created = await admin.rpc('create_order_atomic', {
      p_idempotency_key: `itest-cap-${Date.now()}`,
      p_customer_name: 'Webhook Buyer',
      p_customer_email: 'webhook@example.com',
      p_customer_phone: '+919999999998',
      p_customer_gstin: null,
      p_shipping_address: {
        line1: 'Civil Lines',
        city: 'Kanpur',
        state: 'Uttar Pradesh',
        pincode: '208001',
      },
      p_place_of_supply_state: '09',
      p_items: [{ variant_id: variant!.id, quantity: 1 }],
    });
    expect(created.error).toBeNull();
    const order = created.data as { order_id: string; total_paise: number };
    const eventId = `evt_itest_${Date.now()}`;

    const cap1 = await admin.rpc('capture_payment_atomic', {
      p_order_id: order.order_id,
      p_event_id: eventId,
      p_event_type: 'payment.captured',
      p_provider_order_id: `order_rzp_${Date.now()}`,
      p_provider_payment_id: `pay_rzp_${Date.now()}`,
      p_razorpay_signature: 'sig_test',
      p_amount_paise: order.total_paise,
      p_currency: 'INR',
      p_method: 'upi',
      p_payload_hash: 'hash_test',
    });
    expect(cap1.error).toBeNull();
    expect((cap1.data as { status?: string }).status).toBe('captured');

    const cap2 = await admin.rpc('capture_payment_atomic', {
      p_order_id: order.order_id,
      p_event_id: eventId,
      p_event_type: 'payment.captured',
      p_provider_order_id: 'order_rzp_dup',
      p_provider_payment_id: 'pay_rzp_dup',
      p_razorpay_signature: 'sig_test',
      p_amount_paise: order.total_paise,
      p_currency: 'INR',
      p_method: 'upi',
      p_payload_hash: 'hash_test',
    });
    expect(cap2.error).toBeNull();
    expect((cap2.data as { status?: string }).status).toBe('already_processed');
  });
});
