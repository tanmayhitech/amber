# Operations Runbook (3 AM Playbooks) — Gatimaan Industries

> Never guess or manually run unguarded `UPDATE` queries on production financial tables. Follow the exact playbook below.

## 1. Customer Paid via UPI, Order Still Shows `pending`

1. Search Sentry + Vercel logs for `razorpay/webhook` and the `razorpay_payment_id`.
2. Verify status inside **Razorpay Dashboard → Payments**:
   - If **`captured`**: trigger webhook resend in Razorpay Dashboard (idempotent via `webhook_events.event_id`). Confirm `orders.status = 'paid'` and `payment_transactions` row created.
   - If **`authorized` (not captured)**: do NOT manually mark paid — investigate capture error or auto-refund in Razorpay.
   - If **`failed`**: confirm order expires automatically after 20 min via `pg_cron` (stock + coupon released).
3. Email customer only after confirming DB status.

## 2. Razorpay Webhook Returning `401 Unauthorized`

1. Check `RAZORPAY_WEBHOOK_SECRET` in Vercel matches the active secret in Razorpay Dashboard (watch for trailing whitespace).
2. Confirm `/api/payments/razorpay/webhook` reads raw body (`await req.text()`) — no JSON parsing middleware before HMAC check.
3. Fix env var → redeploy → resend failed events from Razorpay Dashboard.

## 3. Stock Stuck in `quantity_reserved`

1. Run read-only query checking `orders` where `status = 'pending'` and `created_at < now() - interval '20 minutes'`.
2. Check Supabase **`cron.job_run_details`** to verify the 15-min expiry job is running without errors.
3. Trigger `POST /api/cron/expire-orders` with `Bearer CRON_SECRET` (safe & idempotent) to release expired reservations + coupons cleanly.

## 4. Refund Failed or Stuck

1. Check `refunds` table status and Razorpay Dashboard refund ID.
2. Retry refund inside Razorpay Dashboard only if status confirms failed (never double-issue without verifying payment ID).
3. Confirm Credit Note number was issued (`credit_notes`) and `audit_logs` recorded the actor.

## 5. Admin Account Locked Out (Lost MFA / Password)

1. Use Supabase Auth Dashboard (authorized Owner only) to verify identity out-of-band.
2. Reset MFA factor / send password recovery link (never hardcode a password or disable RBAC checks in code).
3. Log recovery event in `audit_logs` / `CHANGELOG.md` Security section.

## 6. Suspected Compromised API Key / Secret

1. Immediately rotate the exposed secret at its provider (Razorpay / Supabase / Resend / Upstash / `ORDER_TOKEN_SECRET` / `CRON_SECRET`).
2. Update Vercel Production + Preview env vars and trigger immediate redeploy.
3. Revoke old key, inspect `audit_logs` + provider usage logs for anomalies, and record the incident in `CHANGELOG.md`.
