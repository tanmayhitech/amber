# AGENTS.md — Hard Engineering Rules (Gatimaan Industries)

> Single rulebook for every human contributor and AI coding agent working in `C:\dev\gatimaan`. Read before modifying any file.

## 1. Non-Negotiable Architecture Rules

- **Stack (Locked):** Next.js (latest stable, App Router) + TypeScript (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`) + Tailwind CSS v4 + `shadcn/ui` + Supabase (PostgreSQL, `@supabase/ssr`, Storage, generated `database.types.ts`) + `zod` + TanStack Query + Zustand (cart line IDs/qty + wishlist IDs ONLY) + Razorpay + Resend + React Email + `@react-pdf/renderer` + Upstash Redis + Cloudflare Turnstile + Sentry + Vitest + Playwright + Vercel.
- **Dependency Direction:** `app/` → `features/` → `components/` → `lib/` → `config/`. Never import backwards. Zero circular imports.
- **File Size Limits:** Components/services `≤ 300` lines; `/api/*` Route Handlers `≤ 120` lines.
- **Single Source of Truth:**
  - Brand/contact/address/GSTIN → `src/config/brand.ts`
  - Currency/shipping/thresholds/expiry → `src/config/commerce.ts`
  - Navigation links → `src/config/navigation.ts`
  - Environment validation → `src/config/env.ts`
  - Order state machine → `src/features/orders/state-machine.ts`
  - Image wrapper → `src/components/media/StoreImage.tsx`
- **Real URL Paths Only:** Never use hash routing (`#shop`).

## 2. Speed & Asset Budgets (Hard CI Gates)

- Initial Storefront JS (`rootMainFiles` for Home & Collection): **`≤ 120 KB` Brotli wire size** / **`≤ 150 KB` gzip** (excluding lazy-loaded modals/checkout/admin/PDF). Measured empty-RSC baseline on Next.js 16.5.3 + React 19.3.1 is `110.9 KB` Brotli / `130.2 KB` gzip.
- Initial CSS: **`≤ 25 KB`** gzipped.
- Mobile 4G targets: **LCP `≤ 1.8s`**, **INP `≤ 100ms`**, **CLS `≤ 0.02`**, **TTFB `≤ 200ms`**, **Lighthouse ≥ 95** (`SEO = 100`).
- **RSC by default:** Fetch initial page data on the server with `Promise.all()`. Push `'use client'` to tiny interactive leaf nodes. Never fetch initial catalog/home data inside `useEffect`.
- **Fonts:** `next/font/google` ONLY. Max **2 families**: `Manrope` (display/headings) + `Inter` (body + `tabular-nums` prices/SKUs).
- **Zero Raster Product Bloat in `public/`:** `public/` must stay **`< 1 MB`** (favicon, vector `icon.svg`, fallback OG image only). All product/hero/editorial imagery lives in Supabase Storage via presigned browser uploads and renders through `StoreImage.tsx` (`next/image`).
- **Razorpay `checkout.js`:** Load ONLY inside `/checkout` when payment starts — never in `layout.tsx`.
- **ISR + Tags:** Use `revalidate` + `revalidateTag('catalog')` / `revalidateTag('home-media')`. Do **not** apply per-request CSP nonces on public ISR routes (see `docs/adr/0003-split-csp-for-isr-speed.md`).

## 3. Security, DB & Commerce Invariants

- **Money:** Store ALL monetary values as integer **paise (`BIGINT`)**. Never use floats for pricing/GST.
- **No Patches or Fallbacks:** Never write `if (rpcError) fallbackToUnlockedJS()`. Always fail closed and surface structured `AppError`.
- **Atomic Checkout & Webhook-First Capture:** Stock checks, coupon redemption, price/tax/shipping recomputation, and order creation happen strictly inside `create_order_atomic`. Payment capture happens strictly inside `capture_payment_atomic` after raw-body `crypto.timingSafeEqual` HMAC verification.
- **No Fake Values:** Never commit real secrets, hardcoded passwords, demo autofill buttons, `rzp_test_` fallback keys, Supabase fallback URLs, `onboarding@resend.dev` redirects, fake GSTINs, fake analytics formulas, or hardcoded invoice years.
- **No `localStorage` for Sensitive State:** Never store orders, prices, stock, coupons, auth tokens, or base64 images in `localStorage`.
- **UI Safety:** Never use `window.alert()`, `window.confirm()`, or `window.prompt()` — use `shadcn/ui` Dialog/Toast. Never use `outline-none` without `focus-visible:` replacement.
- **Database Safety:** Zero `SELECT *`. Always paginate lists. Never touch production DB from tests. Append-only timestamped migrations in `supabase/migrations/` (never create a stale `full_schema_setup.sql`).

## 4. Workflow, Mandatory Logging & Operational Rules

- **Mandatory Task Log (Every Agent, Every Task):** After completing ANY task, phase, or fix, append a dated entry (`Added` / `Changed` / `Fixed` / `Security`) to `CHANGELOG.md` naming what changed and whether `npm run verify` passed. When a client blocker is resolved, check it off in `docs/CLIENT_INPUTS.md` and update the corresponding `src/config/*` file.
- **Never auto-start dev servers or background daemons** without explicit user request.
- **Never push directly to `main`.** Open PRs passing `npm run verify` (`lint && typecheck && test:unit && build`).
- **Always run `npm run verify` before finishing a phase.** Report exact command output.
- **Folder Hygiene:** Repo lives outside OneDrive at `C:\dev\gatimaan`. Do NOT create `PROJECT_STATUS.md`, `AUDIT_v*.md`, `full_schema_setup.sql`, or one-off patch scripts.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
