# ADR 0001 — Next.js App Router + RSC Default

- **Date:** 2026-12-21
- **Status:** Accepted

## Context

Gatimaan Industries needs edge-fast public storefront performance on Indian 4G mobile (`LCP ≤ 1.8s`, `JS ≤ 120 KB` Brotli / `≤ 150 KB` gzip) alongside a full authenticated `/admin/*` panel, GST PDF streaming, Razorpay webhooks, and SEO-friendly product URLs.

## Decision

Use **Next.js (App Router)** with **React Server Components (RSC)** by default, strict TypeScript, Tailwind CSS v4, and `shadcn/ui`. Restrict `'use client'` strictly to interactive leaf components and lazy-load modals, checkout scripts, charts, and admin modules via `next/dynamic`.

## Consequences

- Public pages ship minimal JS and cache cleanly at the Vercel Edge via ISR tags.
- Contributors must enforce the `app/ → features/ → components/ → lib/ → config/` boundary and avoid `useEffect` initial data fetches.
