# Deployment & Rollout Guide — Gatimaan Industries

## Environment Matrix

| Env                   | Branch / Host                     | Supabase Project                | Razorpay Mode                 | Resend Sender                            |
| :-------------------- | :-------------------------------- | :------------------------------ | :---------------------------- | :--------------------------------------- |
| **Local**             | `localhost:3000`                  | Local Docker (`supabase start`) | Test keys (`.env.local` only) | Dev capture / test inbox                 |
| **Staging / Preview** | PR Previews (Vercel)              | Dedicated staging project       | Test keys                     | Verified staging subdomain               |
| **Production**        | `main` (`gatimaanindustries.com`) | Dedicated production project    | Live keys ONLY                | Verified `orders@gatimaanindustries.com` |

_(Never run tests or `seed.sql` against Production.)_

## Strict Rollout Order

1. **Database first:** Run pending append-only migrations against target Supabase project (`supabase db push`) and verify row counts / RLS policies.
2. **Regenerate types & verify CI:** Confirm `npm run db:types` and `npm run verify` pass cleanly in PR.
3. **Storage buckets & assets:** Upload optimized hero/poster/product photos to Supabase Storage (keep `public/` `< 1 MB`).
4. **Configure `pg_cron` expiry job:** Schedule `expire_pending_order_atomic` (or authenticated `net.http_post` to `/api/cron/expire-orders`) every 15 minutes.
5. **Deploy application:** Merge PR → Vercel Production deploy.
6. **Post-deploy smoke test:** Hit `/api/health`, submit a test inquiry, run a real `₹1` live payment + webhook capture + PDF invoice download + refund (on a hidden test SKU).

## DNS, Email & Webhook Checklist

- **Domain DNS:** Point `gatimaanindustries.com` & `www` to Vercel (canonical `308` redirect to non-`www`).
- **Resend DNS:** Add **SPF**, **DKIM**, and **DMARC** records for `gatimaanindustries.com`. Confirm verified sender before enabling production emails.
- **Razorpay Webhook:** Register `https://gatimaanindustries.com/api/payments/razorpay/webhook` for `payment.captured`, `payment.failed`, and `refund.processed`. Store webhook signing secret in Vercel Production (`RAZORPAY_WEBHOOK_SECRET`).
- **Legacy 301 Redirects:** Map every old live `gatimaanindustries.com` product/category URL to its new `/collections/*` or `/products/*` path inside `next.config.ts` before DNS cutover to protect SEO rankings.

## Backup & Restore Verification

- Confirm Supabase daily automated backups (or PITR on Pro tier) are enabled.
- Perform a quarterly restore drill into a fresh temporary branch/project and verify order/invoice totals match.
