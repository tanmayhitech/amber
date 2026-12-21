# ADR 0004 — 2-Font Rule & Zero Raster Product Media in `public/`

- **Date:** 2026-12-21
- **Status:** Accepted

## Context

Our early HTML prototype loaded ~9.5 MB of raw JPEGs and 3 Google Font families (`Manrope`, `Inter`, `JetBrains Mono`) from an external origin — unacceptable for mobile speed and git repository hygiene.

## Decision

1. Cap fonts at **2 self-hosted families** via `next/font/google`: **`Manrope`** (`300/600/700`) for display/headings and **`Inter`** (`400/500/600/700` with `tabular-nums`) for body, SKUs, and prices.
2. Keep `public/` strictly **`< 1 MB`** (favicon, vector `icon.svg`, fallback OG image). Upload all hero, finish poster, gallery, and product imagery to **Supabase Storage** via presigned URLs and render exclusively through `StoreImage.tsx` (`next/image` → AVIF/WebP).

## Consequences

- Initial above-the-fold payload targets `< 250 KB` with zero external font TLS latency and zero git repo bloat.
