# Design System — Gatimaan Industries

## Color Tokens (`src/app/globals.css` — Tailwind v4)

Theme: **Obsidian & Brushed Champagne** (neutral architectural darks so PVD Gold, Rose Gold, Copper, Antique, and Matte Black finishes own the color stage with zero blue/orange hue clash).

| Token                 | Hex       | Role                                                     | Contrast Check (WCAG AA `≥ 4.5:1`)               |
| :-------------------- | :-------- | :------------------------------------------------------- | :----------------------------------------------- |
| `--color-navy-deep`   | `#0E0E10` | Top bar, Hero scrim, Kanpur plant plaque                 | `#FFFFFF` `19.32:1` (AAA) · `#DFC487` `11.37:1`  |
| `--color-navy`        | `#141416` | Primary dark UI, secondary buttons, footer, ink          | `#FFFFFF` `18.40:1` (AAA)                        |
| `--color-navy-mid`    | `#1E1E21` | Hover dark states, Popular Shades sub-strip              | `#FFFFFF` `16.58:1` (AAA)                        |
| `--color-copper`      | `#826128` | Filled Champagne-Brass CTA buttons (white text)          | `#FFFFFF` `5.69:1` (AA)                          |
| `--color-brass`       | `#9E7B3A` | Decorative underlines, thin borders, accent bars/bullets | On `#0E0E10` `4.91:1` (AA) · decorative on light |
| `--color-copper-soft` | `#DFC487` | Highlight phone/accent strictly on dark obsidian         | On `#0E0E10` `11.37:1` (AAA)                     |
| `--color-bg`          | `#FFFFFF` | Storefront canvas                                        | `#141416` `18.40:1` (AAA)                        |
| `--color-surface`     | `#F6F5F2` | Warm Gallery Stone (trust ribbon, Why Us, subtle fills)  | `#141416` `16.88:1` (AAA)                        |
| `--color-line`        | `#E4E1DA` | Warm linen hairline borders & dividers                   | Decorative divider                               |
| `--color-ink`         | `#141416` | Primary body & headings                                  | On `#FFFFFF` `18.40:1` (AAA)                     |
| `--color-muted`       | `#5E5D59` | Secondary copy & labels                                  | On `#FFFFFF` `6.59:1` · `#F6F5F2` `6.05:1` (AA)  |

_(Never place `#DFC487` text on white/stone backgrounds — use `#826128` or `#141416` for AA compliance. Legacy token names `--color-navy*` / `--color-copper*` remain mapped for zero-break compatibility across all routes.)_

## Typography (Strict 2-Font Rule via `next/font/google`)

- **Display & Headings:** `Manrope` — weights `300`, `600`, `700` ONLY.
- **Body, UI, Prices & SKUs:** `Inter` — weights `400`, `500`, `600`, `700` with `font-variant-numeric: tabular-nums` on every price, phone number, SKU, and count.
- **Zero external Google Fonts stylesheet requests. Zero `!important` font overrides.**

## Locked Storefront Components

- **Top Bar:** Obsidian `#0E0E10`, left (`Kanpur Plant Direct · 48-Hr Dispatch · GST Invoices`), right (`Trade Desk +91 9795827127` in `#DFC487` + display-only currency switcher).
- **Header:** Original `GI` monogram + `|` + `GATIMAAN / INDUSTRIES`, `4` uppercase links (`FINISHES` underlined in `#9E7B3A`), `BAG (N)`, Obsidian `GET BULK QUOTE →`.
- **Hero:**
  - **Mobile (`< lg`):** **Variant 1 — Full-Bleed Poster (Left-Aligned Editorial)** — wall-free gleaming metal filling 100% width with smooth Obsidian `#0E0E10` bottom gradient scrim, translucent smoked-glass 4-bead swatch pill directly above left-aligned `Manrope` H1, Brushed Champagne `#826128` CTA, underline guide link, and `60+ Shades · 15 Min Touch-Dry · 3 Pack Sizes`.
  - **Desktop (`lg+`):** Full-bleed side-by-side steel-to-finish showcase with Obsidian left wall, feathered liquid-metal coating sweep, per-letter kinetic headline animation, and compact textless frosted 4-bead pill with circular timer arc.
- **Section 2:** Slim Warm Gallery Stone `#F6F5F2` inline trust ribbon.
- **Section 3:** Centered `Explore Our Finish Ranges` + short `#9E7B3A` rule + `4` full-bleed `3:4` poster cards with white `VIEW SHADES →` CTA (turns Champagne-Brass `#826128` on hover).
- **Section 4+:** `#F6F5F2` `Why Choose Gatimaan`, stone plinth square product cards, project gallery, WhatsApp GST Bulk Quote Desk, 3-step spray guide, two-tone Obsidian footer.

## Spacing, Radius & Motion

- Container: `max-w-[1260px]` with `32px` desktop / `16px` mobile side padding.
- Radius: sharp architectural — `0–3px` cards/buttons; `999px` reserved **strictly** for the 4-bead swatch pill.
- Motion: GPU-composited `transform`/`opacity` only, respecting `prefers-reduced-motion: reduce`.

## 5 Mandatory UI States (Every Dynamic Screen)

1. **Loading:** Exact-height skeleton matching final layout (`CLS ≤ 0.02`).
2. **Empty:** Plain explanation + primary action (e.g., `Clear filters` / `Explore finishes`).
3. **Error:** Calm message + retry button (never raw stack traces).
4. **Offline:** Non-blocking toast/banner warning before payment/form submission.
5. **Success:** Crisp confirmation (order number, toast, or sent-state feedback).

## Accessibility Checklist

- Focus rings: `focus-visible:outline-2 focus-visible:outline-[#141416] focus-visible:outline-offset-2` (never bare `outline-none`).
- Modals/drawers: focus trap + `Escape` close + return focus.
- Every `<img>` carries meaningful `alt` text (empty `alt=""` for decorative overlays).
- Color never sole indicator of active/error states (pair with border/icon/label).
- Mobile touch targets `≥ 44×44px` verified at `390px` viewport + `@axe-core/playwright`.
