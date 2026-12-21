# Security — Gatimaan Industries

> Never store secret values in docs, git, or client code. Only secret **names** appear here (see `.env.example`).

## Threat Model & Mitigations

| Threat                            | Mitigation                                                                                                                                                                                           |
| :-------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Price / coupon tampering**      | Server computes ALL prices, discounts, shipping & GST in `create_order_atomic` (integer paise). Frontend values ignored.                                                                             |
| **Stock-hold DoS / overselling**  | `FOR UPDATE` deterministic lock ordering + `CHECK (reserved <= on_hand)` + `pg_cron` 20-min pending expiry releasing stock & coupon.                                                                 |
| **Fake payment / webhook replay** | Raw-body HMAC verified with `crypto.timingSafeEqual` + `Buffer.byteLength` + `webhook_events (UNIQUE)`. Exact `amount_paise` + `INR` check.                                                          |
| **Admin takeover**                | `app_metadata.role` (`owner`, `ops`, `catalog`) checked server-side; requires `banned_until IS NULL`, `email_confirmed_at IS NOT NULL`, and **MFA (TOTP)**. No hardcoded passwords or demo autofill. |
| **Order / coupon enumeration**    | Strict Upstash sliding-window limits + Turnstile + uniform `403`/`404` on `/api/orders/track` + signed expiring `ORDER_TOKEN_SECRET` tokens.                                                         |
| **Malicious image uploads**       | Signed browser → Storage URLs only; server validates magic bytes (`PNG/JPEG/WebP/AVIF`), strips EXIF metadata, caps size at `5 MB`. Zero base64 in DB/`localStorage`.                                |
| **XSS / CSV injection**           | Strict CSP headers (no `'unsafe-eval'`), React Email auto-escaping, `https:` validation on URLs, RFC 4180 CSV serializer prefixing `= + - @ \t \r` cells.                                            |
| **Cost/note data leaks**          | Public reads hit safe views (`v_public_*`) hiding `cost_price_paise`, `admin_notes`, `razorpay_signature`.                                                                                           |
| **Secret leakage**                | Husky + `lint-staged` + `gitleaks` + `scripts/scan-secrets.mjs` exiting `1` in CI on any leak.                                                                                                       |

## Split CSP Rationale (Speed + Security)

- **Public ISR Storefront (`/`, `/collections/*`, `/products/*`, `/about`, `/help`, `/contact`):** Static strict CSP via `next.config.ts` headers (no per-request dynamic nonce) so Vercel Edge serves **ISR-cached HTML at `TTFB ≤ 200ms`**.
- **Sensitive Dynamic Routes (`/admin/*`, `/checkout`, `/api/*`):** Dynamic per-request nonce CSP set in `src/proxy.ts` without `'unsafe-eval'`.
- See `docs/adr/0003-split-csp-for-isr-speed.md`.

## Secret Names Inventory

- Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- Tokens/Cron: `ORDER_TOKEN_SECRET`, `CRON_SECRET`
- Payments: `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
- Email: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`
- Rate limit & Bot: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`
- Observability: `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`
- Shipping (Phase 2): `SHIPROCKET_API_EMAIL`, `SHIPROCKET_API_PASSWORD`

## Key Rotation Procedure

1. Generate new high-entropy secret (≥ 32 random bytes for `ORDER_TOKEN_SECRET` / `CRON_SECRET`).
2. Update in Vercel (Production + Preview) and provider dashboard (Razorpay / Supabase / Resend / Upstash).
3. Redeploy application and verify `/api/health` + webhook test event + admin login.
4. Revoke old key at provider and record date in `CHANGELOG.md` (Security section).
