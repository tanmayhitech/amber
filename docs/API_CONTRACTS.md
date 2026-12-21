# API Contracts — Gatimaan Industries

> Every `/api/*` Route Handler lives under `src/app/api/`, is `≤ 120` lines, validates inputs with shared `zod` schemas, and returns structured `AppError` JSON (`{ error: { code, message } }`) — never raw DB stack traces.

| Method & Path                             | Auth / RBAC                            | Rate Limit (Upstash) | Bot / Header                  | Zod Schema / Behavior                                                            | Idempotency                |
| :---------------------------------------- | :------------------------------------- | :------------------- | :---------------------------- | :------------------------------------------------------------------------------- | :------------------------- |
| `GET /api/health`                         | Public (read-only)                     | Light                | None                          | Checks DB ping only (never mutates stock)                                        | Read-only                  |
| `POST /api/cron/expire-orders`            | `Bearer CRON_SECRET`                   | Internal             | `pg_cron` / QStash            | Expires unpaid `pending` > 20 min via `expire_pending_order_atomic`              | Safe to re-run             |
| `POST /api/orders`                        | Public guest / Auth                    | Strict (IP + email)  | Turnstile + `Idempotency-Key` | Validates cart/GSTIN/address; calls `create_order_atomic` (incl. coupon)         | Required `Idempotency-Key` |
| `POST /api/orders/track`                  | Signed order token OR email+order#     | Strict (IP)          | Turnstile                     | Uniform `403`/`404` message on mismatch (no order enumeration)                   | Read-only                  |
| `POST /api/coupons/validate`              | Public                                 | Strict (IP)          | None                          | Returns valid/discount preview only — no code existence oracle                   | Read-only                  |
| `POST /api/payments/razorpay/order`       | Order token / Auth                     | Medium               | None                          | Creates Razorpay order from DB `total_paise` ONLY                                | Safe retry                 |
| `POST /api/payments/razorpay/verify`      | Order token / Auth                     | Medium               | HMAC verify                   | Verifies signature via `timingSafeEqual`; calls `capture_payment_atomic`         | Deduplicated               |
| `POST /api/payments/razorpay/webhook`     | Raw-body HMAC (`X-Razorpay-Signature`) | High (Razorpay)      | None                          | `await req.text()`, checks `webhook_events (UNIQUE)`, returns `200` on duplicate | `webhook_events.event_id`  |
| `POST /api/newsletter`                    | Public                                 | Strict (IP)          | Turnstile                     | Inserts `LOWER(email)`; sends welcome email **only on new insert**               | `ON CONFLICT DO NOTHING`   |
| `POST /api/inquiries`                     | Public                                 | Strict (IP)          | Turnstile                     | Bulk/dealer/contact lead save + notification                                     | Optional key               |
| `POST /api/admin/uploads/presign`         | `catalog` / `ops` / `owner`            | Medium               | Session + MFA                 | Validates MIME + size `≤ 5 MB` + returns signed Storage URL                      | New object key             |
| `GET /api/admin/orders/[id]/invoice`      | `ops` / `owner`                        | Medium               | Session + MFA                 | Streams real CGST/SGST/IGST PDF (`@react-pdf/renderer`)                          | Read-only                  |
| `GET /api/admin/orders/[id]/packing-slip` | `ops` / `owner`                        | Medium               | Session + MFA                 | Streams 4×6 packing slip with real scannable barcode                             | Read-only                  |
| `GET /api/admin/ledger/export`            | `owner`                                | Low                  | Session + MFA                 | RFC 4180 CSV with formula neutralization (`= + - @`)                             | Read-only                  |
| `POST /api/admin/**` (CRUD/mutations)     | `catalog` / `ops` / `owner` per route  | Medium               | Session + MFA                 | Every handler starts with `requireAdmin(req, requiredRole)` + logs `audit_logs`  | Per mutation               |

## Standard Error Codes

- `VALIDATION_ERROR` (`400`) — Zod schema failure (field-level safe messages)
- `UNAUTHENTICATED` (`401`) — Missing/expired session or invalid webhook HMAC
- `FORBIDDEN` (`403`) — Insufficient role, banned user, unconfirmed email, or invalid order token
- `NOT_FOUND` (`404`) — Missing resource (uniform message on `/track`)
- `CONFLICT` (`409`) — Out of stock, duplicate active state, invalid state transition
- `RATE_LIMITED` (`429`) — Upstash sliding-window exceeded (`Retry-After`)
- `INTERNAL_ERROR` (`500`) — Logged to Sentry; safe generic copy to client
