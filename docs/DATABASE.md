# Database Design & Invariants — Gatimaan Industries

> Append-only timestamped SQL migrations live in `supabase/migrations/` (Phase 2). Never maintain a stale `full_schema_setup.sql`. Regenerate `src/lib/db/database.types.ts` via `npm run db:types` after every migration.

## Migration Plan (`0001` → `0009`)

1. `0001_extensions_and_helpers.sql` — `pgcrypto`, `pg_cron` (where available), `set_updated_at()`, `prevent_mutation()`.
2. `0002_catalog.sql` — `categories`, `products` (`slug`, `status`, `hsn_code`, `gst_rate_bps`, `lead_time_days`, `focal_x`, `focal_y`, `is_surface_only_liquid`), `product_variants` (`sku`, `price_paise`, `compare_at_paise`, `cost_price_paise`, `pack_count`, `volume_label`, `shipping_weight_grams`, `is_active`), `product_images`.
3. `0003_inventory.sql` — `inventory_items` (`quantity_on_hand`, `quantity_reserved`, `CHECK (quantity_reserved >= 0 AND quantity_reserved <= quantity_on_hand)`), append-only `inventory_movements`.
4. `0004_customers_and_orders.sql` — `customers`, `addresses`, `orders` (`BIGINT` paise totals, `customer_email`, `customer_gstin`, `place_of_supply_state`, `invoice_number`, `idempotency_key UNIQUE`), `order_items` (immutable snapshots + `ON DELETE RESTRICT`), `invoice_sequences` (FY-aware, never hardcoded years), `credit_note_sequences`.
5. `0005_payments_and_fulfilment.sql` — `payment_transactions` (`ON DELETE RESTRICT`), `refunds`, `credit_notes`, `shipments` (manual AWB + optional Shiprocket ID), `webhook_events` (`event_id UNIQUE`).
6. `0006_promotions_and_content.sql` — `coupons` (case-insensitive `UNIQUE (LOWER(code))`, `CHECK (discount_type <> 'percentage' OR discount_value <= 100)`), `coupon_redemptions`, `store_settings`, `home_blocks`.
7. `0007_inquiries_and_audit.sql` — `inquiries`, `newsletter_subscribers` (`UNIQUE (LOWER(email))`), append-only `audit_logs` (`actor_id`, `action`, `entity_type`, `entity_id`, `before_json`, `after_json`).
8. `0008_rls_views_and_grants.sql` — RLS enabled on **100%** of tables; safe public views hiding `cost_price_paise`, `admin_notes`, `razorpay_signature`.
9. `0009_atomic_rpcs.sql` — `create_order_atomic`, `capture_payment_atomic`, `cancel_order_atomic`, `expire_pending_order_atomic`, `process_return_atomic` (returns/RTO restock + credit note), `adjust_inventory_atomic`, plus admin product/variant mutation RPCs.

## Hard Database Invariants

- **Integer Money Only:** All monetary columns end in `_paise` (`BIGINT`) with `CHECK (col >= 0)`. Zero floats.
- **Deadlock Prevention:** `create_order_atomic` aggregates duplicate `variant_id` rows, sorts by `variant_id ASC`, and locks `inventory_items FOR UPDATE` in deterministic order.
- **Coupon Inside Order TX:** No public `redeem_coupon` endpoint. Validation, usage limits, and redemption run inside `create_order_atomic`.
- **Financial Immutability:** `ON DELETE RESTRICT` on `orders`, `order_items`, `payment_transactions`, `refunds`, `credit_notes`. `prevent_mutation()` triggers block `UPDATE`/`DELETE` on `inventory_movements`, `audit_logs`, and `order_items`.
- **Indexes:** Index every foreign key plus `orders(LOWER(customer_email))`, `orders(status, created_at)`, `products(status, category_id)`, `product_variants(sku)`, `coupons(LOWER(code))`.
- **Zero `SELECT *`:** Every query names exact columns. Lists are paginated (`limit`/cursor).

## Order & Payment State Machine

```mermaid
stateDiagram-v2
  [*] --> pending: create_order_atomic (stock reserved)
  pending --> paid: capture_payment_atomic (webhook / verify)
  pending --> expired: expire_pending_order_atomic (pg_cron 15m)
  pending --> cancelled: cancel_order_atomic (releases stock + coupon)
  paid --> packed: admin pack + invoice issued
  paid --> cancelled: cancel_order_atomic (triggers refund + restock)
  packed --> shipped: AWB assigned
  shipped --> delivered: delivery confirmed
  shipped --> rto: process_return_atomic (courier RTO restock)
  delivered --> returned: process_return_atomic (refund + credit note)
  cancelled --> refunded: refund settled
  returned --> refunded: refund settled
```

_(Never use `cancel_order_atomic` for `shipped` or `delivered` orders — use `process_return_atomic`.)_

## RLS Policy Matrix (Summary)

| Table / View                                       | Anon (Public)           | Authenticated Customer         | `catalog`                      | `ops`                 | `owner`              | Service Role (Server RPC) |
| :------------------------------------------------- | :---------------------- | :----------------------------- | :----------------------------- | :-------------------- | :------------------- | :------------------------ |
| Public catalog views (`v_public_products`, etc.)   | `SELECT` published only | `SELECT` published only        | `SELECT`                       | `SELECT`              | `SELECT`             | All                       |
| `products` / `variants` / `images` / `home_blocks` | No direct table read    | No direct table read           | `SELECT` / `INSERT` / `UPDATE` | `SELECT`              | All                  | All                       |
| `orders` / `order_items` / `payment_transactions`  | None                    | Own orders via token/auth only | None                           | `SELECT` / status RPC | All (`SELECT` + RPC) | All                       |
| `inventory_movements` / `audit_logs`               | None                    | None                           | Read own entity                | `SELECT`              | `SELECT`             | `INSERT` only             |
| `coupons` / `inquiries`                            | None (RPC/API only)     | None                           | None                           | Manage                | All                  | All                       |
| `store_settings`                                   | Public subset view      | Public subset view             | `SELECT`                       | `SELECT`              | All                  | All                       |

## Verified Catalog Reconciliation Note

- **Live catalog baseline:** `4` groups · `17` listings (`16` merged cards) · `31` SKUs (`GI01–GI25` + `PC-02`) · `64` pcs total across all 31 SKUs (`₹499–₹11,999`).
- **Pending client sign-off:** Offline shade sheets (`25` Glossy, `25` Matte, `10` Antique `A01–A10`), `-FREE SIZE 1` cleanup, `GI17` weight check (`1.0 kg` vs `1.1 kg`), `Shinex` (`0` SKUs), HSN/GST rates.
