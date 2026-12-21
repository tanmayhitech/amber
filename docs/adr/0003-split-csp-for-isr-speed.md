# ADR 0003 — Split CSP Strategy to Preserve ISR Edge Caching

- **Date:** 2026-12-21
- **Status:** Accepted

## Context

Attaching dynamic per-request CSP nonces in `src/proxy.ts` to every route forces Next.js App Router to opt out of static/ISR caching, breaking our `TTFB ≤ 200ms` edge-caching budget on public storefront pages.

## Decision

Apply **static strict CSP headers** via `next.config.ts` (without `'unsafe-eval'`) on public ISR routes (`/`, `/collections/*`, `/products/*`, `/about`, `/help`, `/contact`). Apply **dynamic per-request nonce CSP** in `src/proxy.ts` strictly on sensitive dynamic routes (`/admin/*`, `/checkout`, `/api/*`).

## Consequences

- Storefront stays fully edge-cached and fast while admin/checkout/API surfaces enforce maximum nonce-based XSS protection.
- Any third-party script added to public pages must be explicitly allowlisted and reviewed under `docs/SECURITY.md`.
