# Gatimaan Industries — Production Storefront & Commerce Platform

Custom, zero-patch, edge-fast e-commerce platform for **Gatimaan Industries** (**Steel Coat™** PVD/Metallic coatings & **Glossic™** surface care).

> **Current Phase:** **Phase 0 Complete** (foundation docs, configs, and engineering contracts). Next: **Phase 1** (Next.js + TypeScript + Tailwind v4 + `shadcn/ui` + ESLint/CI scaffold).

## Core Stack

- **Frontend:** Next.js (App Router) · TypeScript (`strict`) · Tailwind CSS v4 · `shadcn/ui` · `lucide-react`
- **Backend / Data:** Supabase (PostgreSQL, `@supabase/ssr`, Storage, `pg_cron`) · `zod`
- **Payments & Shipping:** Razorpay (webhook-first) · Weight-slab shipping (manual AWB at launch; Shiprocket API-ready)
- **Email & PDFs:** Resend + React Email · `@react-pdf/renderer` (A4 GST Tax Invoice + 4×6 Packing Slip)
- **Security & Observability:** Upstash Redis · Cloudflare Turnstile · Sentry · Vercel Speed Insights
- **Testing:** Vitest (unit + local Supabase Docker integration) · Playwright + `@axe-core/playwright`

## Local Folder Rule

Keep this repo at **`C:\dev\gatimaan`** (outside OneDrive) to prevent `node_modules`/`.next` file-lock errors and sync bloat.

## Documentation Index

- [AGENTS.md](./AGENTS.md) — Hard engineering & AI rules
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Layers, RSC/Client boundaries, cache tags
- [docs/DATABASE.md](./docs/DATABASE.md) — Schema, invariants, state machine, RLS matrix
- [docs/API_CONTRACTS.md](./docs/API_CONTRACTS.md) — `/api/*` endpoint specs
- [docs/SECURITY.md](./docs/SECURITY.md) — Threat model, RBAC, split CSP, secret names
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Palette, 2-font rule, spacing, 5 UI states
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) — Rollout order, DNS, webhooks, redirects
- [docs/RUNBOOK.md](./docs/RUNBOOK.md) — Emergency 3 AM playbooks
- [docs/adr/](./docs/adr/) — Architecture Decision Records

## Quickstart (Available Once Phase 1 + Phase 2 Land)

1. Copy `.env.example` to `.env.local` and fill local keys (never commit `.env.local`).
2. Install dependencies: `npm ci`
3. Start local Supabase (Docker required): `npm run db:start`
4. Reset & generate types: `npm run db:reset && npm run db:types`
5. Run verification gate: `npm run verify`
6. Start dev server manually when needed: `npm run dev`
