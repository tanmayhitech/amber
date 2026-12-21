# ADR 0002 — Supabase Atomic RPCs + `pg_cron` Pending Order Expiry

- **Date:** 2026-12-21
- **Status:** Accepted

## Context

Overselling, coupon abuse, webhook replays, and abandoned UPI checkouts can lock stock indefinitely. Additionally, Vercel Hobby tier allows only daily cron execution — insufficient for a 20-minute unpaid order expiry SLA.

## Decision

Execute order creation (including coupon validation/redemption), payment capture, cancellation, returns/RTO restock, and stock adjustments exclusively inside **PostgreSQL atomic RPCs** using integer paise (`BIGINT`) and deterministic `FOR UPDATE` locking. Run unpaid order expiry every **15 minutes** using **Supabase `pg_cron`** (with `/api/cron/expire-orders` kept as an authenticated Bearer fallback/manual trigger for Upstash QStash or Runbook recovery).

## Consequences

- Zero race conditions or stock-hold DoS even on free/starter infrastructure tiers.
- All DB mutations require append-only SQL migrations and regenerated `database.types.ts`.
