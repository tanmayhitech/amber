# Changelog

All notable changes to the **Gatimaan Industries** e-commerce platform are documented here.

## [0.1.0] — 2026-12-22 (Phase 1 — Tooling, Security Shell & CI)

### Added

- Installed Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `6.0.3`, Tailwind CSS v4, `zod` v4, Supabase SSR/JS, TanStack Query v5, Zustand v5, `lucide-react`, `server-only`, ESLint `9.39.5`, Prettier, Vitest `5.1.2`, Husky, and `lint-staged`.
- Added Zod-validated lazy environment loader (`src/config/env.ts`), money/GST integer-paise utilities (`src/lib/format/money.ts`), IST date formatter (`src/lib/format/date.ts`), structured JSON logger (`src/lib/observability/logger.ts`), RFC 4180 formula-neutralizing CSV serializer (`src/lib/security/csv.ts`), `AppError` (`src/lib/security/errors.ts`), and constant-time HMAC order-tracking tokens (`src/lib/auth/order-token.ts`).
- Added split CSP security setup: static strict CSP in `next.config.ts` for ISR public storefront routes and per-request nonce CSP in Next.js 16 `src/proxy.ts` for `/admin/*`, `/checkout/*`, and `/api/*`.
- Added root layout (`Manrope` + `Inter` via `next/font/google`), Tailwind v4 `@theme inline` design tokens, `error.tsx`, `not-found.tsx`, `robots.ts`, vector `public/icon.svg` (`0.4 KB`), and minimal placeholder `src/app/page.tsx`.
- Added build/security gate scripts (`scripts/verify-env.mjs`, `scripts/check-bundle-budget.mjs`, `scripts/scan-secrets.mjs`), GitHub Actions workflows (`.github/workflows/ci.yml`, `.github/workflows/db-migrate-check.yml`), Husky pre-commit hook (`.husky/pre-commit`), `.prettierignore`, and unit test suites (`tests/unit/money.test.ts`, `tests/unit/csv.test.ts`, `tests/unit/order-token.test.ts`).

### Changed

- Migrated deprecated `src/middleware.ts` to Next.js 16 `src/proxy.ts` and updated references in `next.config.ts`, `docs/SECURITY.md`, and ADR `0003`.
- Switched `eslint.config.mjs` from `FlatCompat` to native `eslint-config-next` v16 flat config exports and removed unused `@eslint/eslintrc`.
- Updated `vitest.config.ts` from `__dirname` to `import.meta.dirname`.
- Updated `scripts/check-bundle-budget.mjs` to scan Next.js 16 Turbopack's `.next/static/chunks/*.css` and enforce both **Brotli (`≤ 120 KB`)** wire budget and **gzip (`≤ 150 KB`)** cap above the measured Next.js `16.5.3` + React `19.3.1` empty-RSC baseline (`110.9 KB` Brotli / `130.2 KB` gzip); updated `AGENTS.md` and ADR `0001` accordingly.

### Verified

- `npm run lint` (`eslint . --max-warnings=0`), `npm run typecheck` (`tsc --noEmit`), `npm run test:unit` (3 files, 21 tests), `npm run build` (`verify-env`, `next build`, `check-bundle-budget`, `scan-secrets`), and `npm run format:check` all passed after final Prettier formatting.
- Measured budgets: `public/` `0.4 KB / 1024.0 KB`, CSS `4.5 KB gzip / 4.0 KB br (limit 25.0 KB)`, Root JS `110.9 KB br (limit 120.0 KB) · 130.2 KB gzip (limit 150.0 KB)`, secret scan `PASS`.

## [0.0.0] — 2026-12-21 (Phase 0 — Foundation)

### Added

- Created clean non-OneDrive repository root at `C:\dev\gatimaan`.
- Added `AGENTS.md`, `README.md`, `.env.example`, `.github/PULL_REQUEST_TEMPLATE.md`, and `CHANGELOG.md`.
- Added single-source configuration modules: `src/config/brand.ts`, `src/config/commerce.ts`, and `src/config/navigation.ts` (verified Kanpur details; unconfirmed legal/GST/shipping inputs explicitly marked `null`/`TODO_CONFIRM`).
- Added live engineering docs: `ARCHITECTURE.md`, `DATABASE.md`, `API_CONTRACTS.md`, `SECURITY.md`, `DESIGN_SYSTEM.md`, `DEPLOYMENT.md`, `RUNBOOK.md`.
- Added ADRs `0001`–`0004` locking Next.js RSC, Supabase atomic RPCs + `pg_cron` expiry, split CSP for ISR speed, and 2-font / zero-public-raster budgets.
