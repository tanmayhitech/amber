# Design System — Gatimaan Industries

## Color Tokens (`src/app/globals.css` — Tailwind v4)

| Token                 | Hex       | Role                                            | Contrast Check (WCAG AA `≥ 4.5:1`)              |
| :-------------------- | :-------- | :---------------------------------------------- | :---------------------------------------------- |
| `--color-navy-deep`   | `#102336` | `B4` top bar, footer accents                    | `#E2EAF1` `13.13:1` · `#FFFFFF` `15.96:1` (AAA) |
| `--color-navy`        | `#18324B` | Primary dark UI, CTA, footer                    | `#FFFFFF` `13.15:1` (AAA)                       |
| `--color-navy-mid`    | `#21405E` | Hover states, footer sub-strip                  | `#FFFFFF` `10.72:1` (AAA)                       |
| `--color-copper`      | `#B55127` | Primary hero CTA, active underline              | `#FFFFFF` `5.03:1` (AA)                         |
| `--color-copper-soft` | `#E6A578` | Highlight phone/accent strictly on dark navy    | On `#102336` `7.61:1` (AAA)                     |
| `--color-bg`          | `#FFFFFF` | Storefront canvas                               | `#131C26` `17.19:1` (AAA)                       |
| `--color-surface`     | `#F4F6F9` | Trust ribbon, `Why Choose Gatimaan`, soft tints | `#131C26` `15.88:1` (AAA)                       |
| `--color-line`        | `#E2E7EE` | Hairline borders & dividers                     | Decorative divider                              |
| `--color-ink`         | `#131C26` | Primary body & headings                         | On `#FFFFFF` `17.19:1` (AAA)                    |
| `--color-muted`       | `#556372` | Secondary copy & labels                         | On `#FFFFFF` `6.15:1` (AA)                      |

_(Never place `#E6A578` text on white backgrounds — use `#B55127` or `#18324B` for AA compliance.)_

## Typography (Strict 2-Font Rule via `next/font/google`)

- **Display & Headings:** `Manrope` — weights `300`, `600`, `700` ONLY.
- **Body, UI, Prices & SKUs:** `Inter` — weights `400`, `500`, `600`, `700` with `font-variant-numeric: tabular-nums` on every price, phone number, SKU, and count _(replaces `JetBrains Mono` to meet the strict 2-font speed budget)_.
- **Zero external Google Fonts stylesheet requests. Zero `!important` font overrides.**

## Locked Storefront Components (Approved Visual Direction)

- **`B4` Top Bar:** Deep navy `#102336`, left (`Kanpur Plant Direct · 48-Hr Dispatch · GST Invoices`), right (`Trade Desk +91 9795827127` + display-only currency switcher).
- **Header:** Clean `GI` monogram SVG + `|` + `GATIMAAN / INDUSTRIES`, `4` bold uppercase links (`FINISHES · SHOP · WHY CHOOSE US · HOW IT WORKS`), `BAG (N)`, `GET BULK QUOTE →`.
- **Hero C1:** Full-bleed steel-to-metal transition photo (`priority` + `fetchPriority="high"` on default `Sunlight Gold` only), left diagonal brushed texture overlay, 3-line `Manrope` H1, copper CTA + quiet underline link, **`S1` unified white pill** swatch switcher (`Sunlight Gold`, `Rose Gold`, `PVD Copper`, `Matte Black`).
- **Section 2:** Slim `#F4F6F9` inline trust ribbon.
- **Section 3:** Centered `42px` `Explore Our Finish Ranges` + short copper rule + **4 dark-base `3:4` poster cards** with white `VIEW SHADES →` button (turns Copper on hover) + companion line.
- **Section 4:** 2-col `Why Choose Gatimaan` (real lobby photo + solid navy Kanpur plant plaque + 4-row copper-square checklist).
- **Section 5+:** Unified pale-grey stone plinth square product cards, project gallery, interactive WhatsApp GST Bulk Quote Desk, 3-step spray guide, two-tone Prussian Navy footer.

## Spacing, Radius & Motion

- Container: `max-w-[1260px]` with `32px` desktop / `16px` mobile side padding.
- Radius: sharp architectural — `0–3px` cards/buttons; `999px` reserved **strictly** for the `S1` swatch pill.
- Motion: GPU-composited `transform`/`opacity` only, respecting `prefers-reduced-motion: reduce`.

## 5 Mandatory UI States (Every Dynamic Screen)

1. **Loading:** Exact-height skeleton matching final layout (`CLS ≤ 0.02`).
2. **Empty:** Plain explanation + primary action (e.g., `Clear filters` / `Explore finishes`).
3. **Error:** Calm message + retry button (never raw stack traces).
4. **Offline:** Non-blocking toast/banner warning before payment/form submission.
5. **Success:** Crisp confirmation (order number, toast, or sent-state feedback).

## Accessibility Checklist

- Focus rings: `focus-visible:ring-2 focus-visible:ring-[#18324B] focus-visible:ring-offset-2` (never bare `outline-none`).
- Modals/drawers (`shadcn/ui` Radix): focus trap + `Escape` close + return focus.
- Every `<img>` carries meaningful `alt` text (empty `alt=""` for purely decorative overlays).
- Color never sole indicator of active/error states (pair with border/icon/label).
- Mobile touch targets `≥ 44×44px` verified at `390px` viewport + `@axe-core/playwright`.
