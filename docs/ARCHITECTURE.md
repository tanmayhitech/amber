# Architecture — Gatimaan Industries

## System Overview

```mermaid
flowchart LR
  User["Shopper / B2B Buyer (Browser)"] --> CDN["Vercel Edge CDN (ISR Cache)"]
  CDN --> Store["Next.js App Router (RSC Pages)"]
  User --> AdminUI["/admin/* Protected Routes (Dynamic Nonce CSP)"]
  User --> API["Thin Route Handlers (/api/*, Zod)"]
  AdminUI --> Auth["Supabase Auth (@supabase/ssr + app_metadata.role + MFA)"]
  Store --> Views["Supabase Safe Public Views (Anon Key)"]
  API --> RPC["PostgreSQL Atomic RPCs (Transaction Pooler)"]
  API --> RZP["Razorpay (Order / Webhook HMAC)"]
  RZP --> API
  API --> Redis["Upstash Redis (Rate Limit)"]
  API --> Turnstile["Cloudflare Turnstile"]
  API --> Resend["Resend + React Email"]
  AdminUI --> Storage["Supabase Storage (Signed Presigned URLs)"]
  Cron["Supabase pg_cron (15 min)"] --> RPC
```

## Layer Dependency Direction

`app/` → `features/` → `components/` → `lib/` → `config/`

Never import upwards. Circular imports are forbidden. File caps: `≤ 300` lines per component/service, `≤ 120` lines per `/api/*` Route Handler.

## RSC vs. Client Boundaries

- **Server Components (default):** All homepage blocks, collection pages, PDP data, SEO metadata, sitemap, robots, and admin data tables load on the server with `Promise.all()`. Slow secondary blocks wrap in `<Suspense>` with exact-height skeletons.
- **Client Components (`'use client'` leaf nodes only):** Hero `S1` shade switcher, display currency switcher, product size selector, `Add to Bag` button, cart drawer trigger, filter drawer, checkout payment launcher, and admin forms.
- **Lazy-loaded (`next/dynamic`):** Search modal, Quick View, Cart drawer internals, Charts, Admin widgets, PDF preview, and Razorpay `checkout.js` (loaded strictly when payment starts on `/checkout`).

## Caching & Revalidation Matrix

| Surface                              | Strategy                             | Tag(s)                                    | Invalidated By                             |
| :----------------------------------- | :----------------------------------- | :---------------------------------------- | :----------------------------------------- |
| `/` Homepage                         | ISR (Edge cached)                    | `catalog`, `home-media`, `store-settings` | Admin media/product/settings mutation      |
| `/collections/[slug]`                | ISR (Edge cached)                    | `catalog`                                 | Admin product/variant/category mutation    |
| `/products/[slug]`                   | ISR (Edge cached)                    | `catalog`                                 | Admin product/variant/price/image mutation |
| `/cart`, `/checkout`, `/track-order` | Dynamic SSR (`no-store`)             | —                                         | Always fresh stock & session               |
| `/admin/*`                           | Dynamic SSR (`no-store`) + nonce CSP | —                                         | Authenticated staff only                   |

_(No `localStorage` catalog caching. No Realtime subscriptions for anonymous shoppers.)_

## Single Source of Truth Table

| Domain                                       | Canonical File / Location                                             |
| :------------------------------------------- | :-------------------------------------------------------------------- |
| Brand, address, contact, GSTIN               | `src/config/brand.ts`                                                 |
| Currency, shipping slabs, expiry, cache tags | `src/config/commerce.ts`                                              |
| Navigation links                             | `src/config/navigation.ts`                                            |
| Environment validation                       | `src/config/env.ts`                                                   |
| Order status transitions                     | `src/features/orders/state-machine.ts`                                |
| Image rendering (`next/image`)               | `src/components/media/StoreImage.tsx`                                 |
| DB schema types                              | `src/lib/db/database.types.ts` _(auto-generated from local Supabase)_ |
| Prices, stock, GST, coupon validity          | PostgreSQL atomic RPCs (`supabase/migrations/0009_atomic_rpcs.sql`)   |

## Key Design Decisions (See `docs/adr/`)

- **Display currency switcher:** Optional client display conversion (`INR/USD/AED/EUR/GBP`); server checkout & GST invoicing always settle strictly in **`INR`**.
- **Split CSP:** Static hash-based/strict CSP on public ISR routes keeps `TTFB ≤ 200ms`; dynamic per-request nonce CSP applies on `/admin/*`, `/checkout`, and `/api/*`.
- **Order expiry:** Runs via **Supabase `pg_cron`** every 15 minutes (works on free tier; avoids Vercel Hobby 1×/day cron limit).
