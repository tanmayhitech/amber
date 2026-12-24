# Changelog

All notable changes to the **Gatimaan Industries** e-commerce platform are documented here.

## [0.9.22] — 2026-12-25 (Editorial Split Mobile Home Hero & Restored Footer)

### Changed

- Restored `SiteFooter.tsx` to the previous committed layout (`HEAD`).
- Redesigned the mobile home hero (`HeroSwatchSelector.tsx`, `HeroCopyBlock.tsx`) into a clean two-stage layout: unobstructed silver-to-gold handrail photo stage on top (`h-[40svh]`, `object-[80%_48%]` removing the left pillar edge) blending into a calm solid Obsidian copy stage below with balanced `font-normal` metallic accent phrasing, an inline `Preview Finish` swatch bar (replacing the floating top-right wall pill), full-width `#F8F6F1` primary CTA, edge-to-edge 3-column metrics, and exact `top-[89px] sm:top-[101px]` sticky offset.

## [0.9.21] — 2026-12-25 (India Flag, Full-Width Obsidian Trust Strip, Compact Mobile Cross-Sells, AED Bidi Fix & Redesigned Mobile Footer)

### Changed

- Added a crisp inline SVG Indian Tricolor flag beside `India` in the **Country of Origin** ledger row (`FinishBelowFoldDetails.tsx`).
- Balanced the mobile **Obsidian Trust & Payment Strip** (`FinishBelowFoldDetails.tsx`) with centered concise items (`Made in India · Kanpur Direct · 256-bit SSL`) and full-width symmetric `3 × 2` payment plaques (eliminating the right-edge gap).
- Tightened mobile **Recommended Protection & Prep** cards (`FinishBelowFoldDetails.tsx`) to `w-[64vw] max-w-[234px]` with 1-line truncated titles/benefits so both cards + prices + CTAs sit crisply with a clean peek of card 2; moved `View All Formulations →` below the mobile strip.
- Fixed the scrambled RTL `AED د.إ` label inside `CurrencySwitcher.tsx` to clean `AED`.
- Redesigned `SiteFooter.tsx` for mobile with a clean top brand header, separated `Kanpur Plant & Contact` block with direct phone + email together, full-width edge-to-edge dark payment plaques, and a tidy legal footer line.

## [0.9.20] — 2026-12-25 (Distinct Architectural Section Backgrounds)

### Changed

- Established a distinct multi-surface band cadence across finish pages: gallery white Configurator (`#FFFFFF`) → warm ivory Description (`#F8F6F1`) → **Obsidian Trust & Payment Strip** (`#121215` with dark-variant payment plaques) → gallery white Application Process (`#FFFFFF`) → warm travertine Customer Reviews (`#EFEBE3`) → cool brushed-steel mist Recommended Protection & Prep (`#F4F6F8`) → warm stone linen FAQ & Plant Desk (`#F6F4EE`) → Obsidian Footer (`#141416`).

## [0.9.19] — 2026-12-25 (Mobile Above-the-Fold Fit, Font-Weight Hierarchy, Swatch Swipe Fade & Touch Targets)

### Changed

- Removed the mobile accordion toggle around **Product Description & Origin** (`FinishBelowFoldDetails.tsx`) so the description and origin ledger always render open by default across mobile and desktop (no `+` toggle button).
- Removed duplicate mobile controls: hid `← All Finishes` on mobile (`collections/[slug]/page.tsx`) and hid `View Bag (N) →` under `Add to Bag` on mobile (`FinishBuyActions.tsx`) since both are already reachable from the breadcrumb and sticky header.
- Tightened mobile hero height (`h-[208px]` / `h-[204px]` in `FinishSampleGallery.tsx`) and vertical padding so `Order on WhatsApp →` sits cleanly above the `844px` mobile fold with zero clipping.
- Rebalanced mobile typographic hierarchy: elevated inline price to `20px / 600` (`₹` `13px / 500` in `ink/70`) in `FinishRangeConfigurator.tsx`, calmed uppercase form labels/breadcrumbs/eyebrows from `600` → `500` (`FinishShadePicker.tsx`, `FinishBuyActions.tsx`, `FinishBelowFoldDetails.tsx`), and distinguished unselected (`500`) vs selected (`600`) pack pills.
- Added a soft right-edge white fade cue to the mobile 25-shade swatch rail (`FinishShadePicker.tsx`), raised sub-11px card metadata (`SKU` `10.5px`, unit note `11px`, single-line truncated card eyebrow `11px`), removed truncation from the `Product Description & Origin` accordion summary, and upgraded mobile touch targets (`View All 25 ▾` `40px`, companion `Add to Bag` `42px`, footer links `py-2`).

## [0.9.18] — 2026-12-25 (Editorial Breathing Space, Scroll-Depth Parallax, Smooth Accordions, Shade Cross-Fade & Arrow-less Scrollbar)

### Changed

- Fixed the Chromium scrollbar override by scoping `scrollbar-width: thin` inside `@supports not selector(::-webkit-scrollbar)` (`globals.css`), restoring the pure arrow-less floating `5px` thumb.
- Upgraded `.reveal-base` to an editorial ease-out-expo curve (`620ms cubic-bezier(0.16, 1, 0.3, 1)`), enriched `ScrollProgressBar.tsx` with a `1.5px` champagne-brass gradient hairline, and added `ParallaxImageFrame.tsx` for gentle GPU scroll-depth motion on the handrail studio photograph (`ApplicationProcessIllustrations.tsx`).
- Added smooth CSS `grid-template-rows` expand/collapse transitions (`.accordion-panel`) with rotating `+` indicators to both `MobileSectionAccordion.tsx` and FAQ items (`FinishFaqDeskSection.tsx`).
- Added tactile `swatch-swap` transitions when switching finish shades (`FinishRangeConfigurator.tsx`), staggered `<Reveal>` entrances on the verification strip and `Recommended Protection & Prep` cards (`FinishBelowFoldDetails.tsx`), `Helpful` → `Noted` micro-feedback (`FinishReviewsSection.tsx`), and increased vertical breathing room across desktop and mobile sections (`py-10/12 sm:py-16 lg:py-20`).
- Replaced raw `·` middots in the mobile verification strip with clean `whitespace-nowrap` list items so no trailing dot wraps onto line 1 at `390px`.

## [0.9.17] — 2026-12-25 (Sleek Scrollbar, Obsidian GI Favicon, Mobile Accordions, Header/Footer Polish & Unified Add-to-Bag)

### Changed

- Replaced the chunky dark OS scrollbar with a whisper-thin `5px` transparent-track thumb (`globals.css`, arrow buttons hidden) so pages stay cleanly scrollable with zero visual edge bar.
- Upgraded `public/icon.svg` from legacy blue `#18324B` to an Obsidian `#0E0E10` & brushed Champagne `#E8CF96` architectural `GI` monogram favicon (`?v=2` cache-bust in `src/app/layout.tsx`).
- Added `MobileSectionAccordion.tsx` (`< md` collapsed by default, `md+` always open) wrapping **Product Description & Origin**, **How to Apply (3 Steps)**, **Customer Reviews (4.9 ★)**, and **FAQ & Plant Desk** on finish pages so mobile shoppers only expand the sections they want while keeping the configurator, payment/origin strip, and companion cross-sells immediately accessible.
- Unified every **Add to Bag** → **Added** button (`FinishBelowFoldDetails.tsx`, `FinishStickyMobileBar.tsx`, `FlagshipProductsSection.tsx`, `AddToBagButton.tsx`, `globals.css`) with `.btn-primary-lux` / `.is-added`, `relative z-10` text stacking, fixed `min-w` (zero width jump), and zero tick glyphs.
- Refined mobile header (`SiteHeader.tsx`, `BagCountLink.tsx`, `MobileNavToggle.tsx` with exact `top-[89px] sm:top-[101px]` drawer offset, borderless thin hamburger, compact `Bag` pill, and trade phone line inside drawer) and mobile footer (`SiteFooter.tsx` `pb-20 lg:pb-12` clearance and balanced payment badge max width).

## [0.9.16] — 2026-12-25 (De-duplicated Series Titles, Applications Copy, Origin 'India' & Sleek Global Top Bar)

### Changed

- Removed 3× repetition of `Steel Coat® Mirror Gloss` / `PVD Matte` / `Antique Series` on finish pages: breadcrumb shortened to `Home / Finishes / Mirror Gloss` (`collections/[slug]/page.tsx`), description eyebrow simplified to `Product Description` (`FinishBelowFoldDetails.tsx`), keeping the full series name exclusively above the configurator shade title.
- Simplified **Country of Origin** value to `India` and added family-specific **Applications** (`railings, lift jambs, hotel lobbies, entrance gates & signage`, etc.) inside both the Description copy and the `<dl>` specification ledger (`FinishBelowFoldDetails.tsx`).
- Refined the top Obsidian utility bar (`SiteHeader.tsx`) into a calm global bar (`Factory-Direct · Made in India · Worldwide Export`, hairline vertical divider, borderless phone link & borderless `CurrencySwitcher.tsx`).

## [0.9.15] — 2026-12-25 (De-cluttered Description, Country of Origin Ledger & Balanced Global Payment Strip)

### Changed

- Collapsed the redundant multi-row description highlights + 4-column trust box stack into two calm sections in `FinishBelowFoldDetails.tsx`: (1) an editorial **Product Description** paired with a non-stretching (`lg:self-start`) 5-row **Origin & Specifications Ledger** featuring explicit **Country of Origin (`Made in India · Kanpur, UP`)**, pack sizes, metal compatibility, domestic GST billing, and international export (`TDS / MSDS on request`); and (2) one slim single-line **Verification & Payment Strip** directly underneath (`Made in India · Factory-Direct from Kanpur · 256-bit SSL Checkout`).
- Reordered `PaymentTrustBadges.tsx` to lead with globally recognized **Visa** & **Mastercard** first (followed by Razorpay, UPI, RuPay, NetBanking) and switched mobile layout to a balanced `grid-cols-3` (`3 + 3` symmetric rows, eliminating the `5 + 1` orphan plaque).

## [0.9.14] — 2026-12-25 (Editorial Process Photography, Global Description, Payment Badges & 1:1 Companion Cards)

### Changed

- Replaced the vector SVG process graphic (`ApplicationStepSvgs.tsx` removed) with a crisp `1344×507` `AVIF 4:4:4` studio photograph (`public/preview/process-steps-v1.avif`, `19.8 KB`) showing a single continuous SS 304 handrail transforming from cloth-wiped steel through HVLP spray mist into mirror-gloss 24K gold (`ApplicationProcessIllustrations.tsx`).
- Upgraded the **Product Description** in `FinishBelowFoldDetails.tsx` with family-specific global Steel Coat™ positioning inspired by `gatimaanindustries.com` (decorative polyurethane spray-PVD alternative, UV & weather shield, scratch & rust armor, multi-metal formula, and `INR / USD / AED / EUR / GBP` display preview with Kanpur export desk note).
- Added clean vector **PaymentTrustBadges** (`Razorpay`, `UPI`, `Visa`, `Mastercard`, `RuPay`, `NetBanking`) directly under **Manufacturer verification** (below Product Description) and in `SiteFooter.tsx` (`checkout settles in INR · export enquiries welcome`).
- Replaced the squashed horizontal companion cards with stately full-bleed `aspect-square` top-image cards matching `FlagshipProductsSection.tsx` (zero grey sidebars, clean SKU tag, bottom surface footer with price + compact `.btn-primary-lux` `Add to Bag`; horizontal snap strip on mobile, balanced 3-column grid on `sm+`).

## [0.9.13] — 2026-12-25 (Verification Below Description, Compact Side-by-Side Bottle Cards, Full-Width Mobile Diagram & Global Scrollbar Fix)

### Changed

- Moved the `Manufacturer verification` bar (`Kanpur Plant Direct`, `15-Min Touch-Dry`, `48-Hr Dispatch`, `100% GST Billing`) directly below the **Product Description** section in `FinishBelowFoldDetails.tsx`.
- Redesigned `Recommended Protection & Prep` into compact horizontal bordered cards (`1:1` edge-to-edge full-bleed bottle on left + clean SKU/price/title/CTA on right) — eliminating every grey side-seam while keeping caps and bases intact and cutting vertical scroll dramatically.
- Removed `min-w-[680px]` on `UnifiedProcessIllustrationSvg` (`ApplicationStepSvgs.tsx`) so all 3 continuous stages (`Prep → Spray → Shield`) fit cleanly inside `390px` mobile screens with zero clipping.
- Aligned all 3 review card attribution footers on one clean baseline (`FinishReviewsSection.tsx`) and added `overflow-x: clip` to `html, body` in `globals.css` to remove the desktop horizontal scrollbar globally.

## [0.9.12] — 2026-12-24 (Unified Continuous Process Diagram, Improved Photo Reviews, Clean Pack Pills & Description Section)

### Changed

- Unified `ApplicationProcessIllustrations.tsx` and `ApplicationStepSvgs.tsx` into ONE continuous horizontal 3-stage handrail illustration (`01 Clean & Prep → 02 Spray Gold → 03 Seal Clear Lock`) across a single seamless bar with open hairline step copy underneath.
- Restored the stronger `4.9` summary + 3 photo review card layout in `FinishReviewsSection.tsx` with cleaner restraint (`lg:self-start`, no floating photo pill stickers or initials avatars, inline shade dot metadata, full untruncated reviewer role lines, tick-free `Helpful` state).
- Removed `500 ml (2 pcs) · GST incl.` beside the price in `FinishRangeConfigurator.tsx`, added breathing space in the header/price/summary block, stripped prices from inside `Pack Size` pills in `FinishBuyActions.tsx`, and added a clean open **Product Description & Pack Details** section in `FinishBelowFoldDetails.tsx`.

## [0.9.11] — 2026-12-24 (Single-Photo Application Spread & Minimal Editorial Reviews)

### Changed

- Replaced the 3 robotic SVG wireframe cards in `ApplicationProcessIllustrations.tsx` with one full-bleed architectural lobby photograph (`/preview/space-lobby-hq.webp`, zero overlays) paired with an open, borderless numbered 3-step list (`01–03`).
- Stripped excessive boxes, progress bars, duplicate photos, pill stickers, initials avatars, and `Helpful` buttons from `FinishReviewsSection.tsx` — replacing them with a calm inline `4.9` header row and 3 open hairline-divided testimonial columns.

## [0.9.10] — 2026-12-24 (Tick-Free Added State, Flush Gallery Alignment, Seamless Bottle Cards & Zero Desktop Horizontal Scroll)

### Fixed

- Removed the `✓` checkmark glyph from `Added to Bag` / `Added` confirmation states across `FinishBuyActions.tsx`, `FinishStickyMobileBar.tsx`, `FinishBelowFoldDetails.tsx`, and `FlagshipProductsSection.tsx` (plus unused `.check-reveal` CSS in `globals.css`).
- Added `overflow-x-clip` on `FinishBelowFoldDetails.tsx` to eliminate the `~1.6px` desktop horizontal scrollbar on finish range pages.
- Blended companion bottle backdrops seamlessly (`#CFD4D9 → #DCE0E5 → #E3E6EA`, `object-contain` without inner padding seam) so full caps and bases render cleanly.
- Aligned desktop gallery bottom flush with the right buy-box bottom (`lg:h-[456px]` / `lg:h-[430px]` in `FinishSampleGallery.tsx`) and widened `Quantity` stepper buttons to `44px` (`w-11`) plus `min-h-[40px]` bottom links for stronger mobile touch targets (`FinishBuyActions.tsx`).

## [0.9.9] — 2026-12-24 (Machined Quantity Stepper, Brushed-Gold Hairline CTA Animation & Cleaner Gallery)

### Changed

- Removed the extra preview caption line below thumbnails in `FinishSampleGallery.tsx` and balanced main gallery height (`lg:h-[404px]` / `lg:h-[378px]`).
- Upgraded `Quantity` in `FinishBuyActions.tsx` into a hairline-divided stone-and-white machined stepper with tactile press detent and kinetic `qty-pop` numeral roll animation.
- Upgraded `.btn-primary-lux` in `globals.css` with a layered satin Obsidian silk gradient, diagonal champagne light sheen sweep (`::before`), center-expanding brushed-gold bottom hairline trace (`::after`), weighted press detent, and smooth emerald `.is-added` + `check-reveal` confirmation state across `FinishBuyActions.tsx` and `FinishStickyMobileBar.tsx`.

## [0.9.8] — 2026-12-24 (Machined PVD Swatch Discs, Inline Pack Prices, Laptop Above-the-Fold Fit & Full Bottle Framing)

### Changed

- Replaced glossy radial-blob swatch spheres with machined linear metallic PVD finish discs (`buildShadeOrbBackground` in `finish-range-meta.ts`) and balanced hairline ring selection in `FinishShadePicker.tsx`.
- Added visible inline prices directly inside every `Pack Size` selector (`500 ml / ₹1,749`, `1 Ltr / ₹2,899`, `5 Ltr / ₹11,999`, or `Trade rate`/`Bulk rate`), plus contextual `Request 5 Ltr Bulk Rate →` B2B copy when `5 Ltr` is selected (`FinishBuyActions.tsx`).
- Compacted desktop configurator vertical rhythm (`FinishRangeConfigurator.tsx`, `FinishSampleGallery.tsx`, `FinishShadePicker.tsx`, `FinishBuyActions.tsx`) so the entire buy box — including `ADD TO BAG` and `Order on WhatsApp →` — fits comfortably above the fold on `1366×768` / `1440×800` laptops, with an honest digital-preview caption balancing the left column baseline.
- Switched companion product cards in `FinishBelowFoldDetails.tsx` to `object-contain` so tall bottle caps and bases never get cropped.

## [0.9.7] — 2026-12-24 (Ultra-Sharp 1920×1080 AVIF 4:4:4 Hero Assets & Subpixel CSS Blur Fixes)

### Changed

- Replaced the blurry, over-sharpened `1344×756` WebP hero images (`hero-v2-*.webp`) with deep-focus `f/11` `1920×1080` `AVIF 4:4:4` (`effort: 6`, `q=62`) pixel-locked color variants (`hero-v3-{gold,rose,copper,black}.avif`, `310.6 KB` total) featuring a bold brushed-steel-to-PVD handrail sweep against wide fluted stone ribs.
- Removed permanent `will-change-transform` GPU compositing at rest, fractional `scale()` scroll blur, and tablet `scale-[1.30]` zooming in `HeroSwatchSelector.tsx`, using integer-pixel vertical parallax only during scroll and centered `object-[72%_46%]` mobile framing so the silver-to-PVD transformation stays tack-sharp across phones, tablets, and desktop monitors.

## [0.9.6] — 2026-12-23 (Mobile Carousel Overflow, Sticky Footer Clearance, Spacing & Touch Ergonomics)

### Fixed

- Fixed mobile horizontal carousel flex-child width expansion on `ApplicationProcessIllustrations.tsx` (`w-[78vw] max-w-[310px]`), `FinishReviewsSection.tsx` (`w-[80vw] max-w-[330px]` with compact `aspect-[16/10]` review photo), and `FinishBelowFoldDetails.tsx` (`w-[76vw] max-w-[300px]` with `aspect-[4/3]` companion bottles) so cards wrap cleanly without clipping SVG art or inflating mobile review images.
- Automatically hid `FinishStickyMobileBar.tsx` when `<footer>` enters view (`FinishRangeConfigurator.tsx`) so mobile buyers can read footer links and plant contact details unobstructed.

### Changed

- Removed duplicate `SUBSTRATE_SPECS` 4-cell strip in `ApplicationProcessIllustrations.tsx`, aligned desktop `4.9` review summary height cleanly (`lg:self-start`), removed internal staging pill copy & reviewer city truncation (`FinishReviewsSection.tsx`), and aligned mobile `More Steel Coat® Finish Families` pills cleanly (`FinishFaqDeskSection.tsx`).
- Improved unselected `Pack Size` button contrast (`border-[#D5D1C8] bg-white text-ink/80`), expanded mobile touch hit areas (`min-h-[36px..44px]`), tightened section scroll rhythm (`py-10 sm:py-12`), and strengthened active ring contrast on the Hero desktop swatch bar (`HeroSwatchPill.tsx`).

## [0.9.5] — 2026-12-23 (Satin Obsidian CTA Sheen, Typographic Price Hierarchy & Clean Architectural Strip)

### Changed

- Upgraded primary CTA styling across `globals.css` (`.btn-primary-lux` metallic champagne hover sheen sweep + lift animation), `FinishRangeConfigurator.tsx`, `FinishBuyActions.tsx` (extracted modular pack/quantity/CTA panel <= 165 lines with crisp inline text links `Order on WhatsApp →` and `View Bag (N) →`), `FinishStickyMobileBar.tsx`, `FlagshipProductsSection.tsx`, and `CartView.tsx`.
- Separated typographic identity of product headings vs pricing (`Manrope` bold H1 vs clean lighter-weight `Inter` `font-medium tabular-nums` price numerals + inline GST note), refined gallery active thumbnail framing (`ring-offset-2`), and hid `activeShade.code` cleanly on mobile viewports (`hidden sm:inline-flex`).
- Replaced Lucide icon badge rows in `FinishBelowFoldDetails.tsx` and `ApplicationProcessIllustrations.tsx` with clean icon-free hairline architectural cells (`Kanpur Plant Direct`, `15-Min Touch-Dry`, `48-Hr Dispatch`, `100% GST Billing`).

## [0.9.4] — 2026-12-23 (Mobile-First Zero-Scroll Configurator, Horizontal Snap Carousels, Sticky Mobile Dock & Touch Nav/Cart Upgrades)

### Added

- Created `src/components/store/FinishShadePicker.tsx` with a **1-row horizontal touch-swipe bead rail** on mobile (`< sm`) plus a `"View All 25 ▾"` quick toggle, keeping the architectural metal preview photo completely on screen while browsing all 25 shades (desktop keeps the flush `7 · 7 · 7 · 4` grid).
- Created `src/components/store/FinishStickyMobileBar.tsx` wired to an `IntersectionObserver` in `FinishRangeConfigurator.tsx` so mobile buyers scrolling through reviews/FAQs can add their selected shade directly to bag without scrolling back up.

### Changed

- Compacted mobile above-the-fold layout (`FinishSampleGallery.tsx` `224px` + `44px` thumbs, single-row `Title + Price` alignment on `< sm` phones) so Image, Title, Price, Shade Rail, Size, and `Add to Bag` fit cleanly on first load.
- Converted **Visual Coating Guide** steps (`ApplicationProcessIllustrations.tsx`), **Customer Reviews** (`FinishReviewsSection.tsx`), and **Recommended Protection & Prep** (`FinishBelowFoldDetails.tsx`) into horizontal snap-scroll mobile strips, and ordered FAQs ahead of the support desk on phones (`FinishFaqDeskSection.tsx`).
- Upgraded site-wide mobile touch ergonomics: direct 1-tap `Mirror Gloss`, `PVD Matte`, and `Antique` configurator chips + backdrop tap-close in `MobileNavToggle.tsx`, and `40px` touch steppers cleanly aligned on mobile `CartView.tsx`.

## [0.9.3] — 2026-12-23 (Header Hierarchy Polish, Unit Price Clarity & Button Hover Micro-Lift)

### Changed

- Reworked the attached Buy Box top block in `FinishRangeConfigurator.tsx`:
  - Moved the shade code (`G02`) cleanly to an architectural right-aligned pill on the series eyebrow bar so `H1` stands alone cleanly (`Antique Gold`).
  - Displayed unit pack price (`₹2,899`) alongside `{activePack.note}` cleanly right under `H1`, reserving multiplied order totals (`Add to Bag — ₹14,495`) inside the primary CTA when quantity `> 1`.
  - Removed the artificial `min-h-[38px]` ghost gap above the divider so description flows tightly into the shade selector.
- Upgraded button & control hover precision across `globals.css` (`.btn-lux:hover` smooth micro-lift + shadow), `FinishRangeConfigurator.tsx` (60fps box-shadow swatch halos, `Pack Size` inset active states + crisp hover lift, disabled-aware `−`/`+` qty steppers, pill-wash WhatsApp & Bag links with translating `→`), `FinishFaqDeskSection.tsx`, and `FinishReviewsSection.tsx`.

## [0.9.2] — 2026-12-23 (Restraint-Focused Buy Box Refinement, Flush 7-Col Edge Alignment & Swatch Hover Tooltips)

### Changed

- Refined `src/components/store/FinishRangeConfigurator.tsx` to strip all duplicate shade labels and noisy subtext:
  - Stacked Series eyebrow, active shade title (`24 K Gold G01`), and clean live price (`₹1,749`) along a single left reading axis (`x = 0`) matching `FinishSampleGallery.tsx` (`lg:h-[446px]`).
  - Replaced redundant `Color — 24 K Gold` / wordy shade sentences with crisp `Engineered for ...` single-line application copy (`shades.ts`) and live hover feedback (`Previewing`).
  - Changed the `7 · 7 · 7 · 4` swatch grid to `grid-cols-[repeat(5,auto)] justify-between sm:grid-cols-[repeat(7,auto)]` so outermost beads sit mathematically flush with the left and right edges of `Pack Size` and `Add to Bag`.
  - Added floating Obsidian micro-tooltips (`Shade Name · Code`), smooth vertical hover lift, and outer halo rings on every color bead.
  - Balanced `FinishSampleGallery.tsx` height (`lg:h-[420px]`) and page spacing (`page.tsx`), and polished `finish-reviews-data.ts` segment labels.

## [0.9.1] — 2026-12-23 (Full-Width 7·7·7·4 Desktop Palette & Above-the-Fold Symmetry)

### Changed

- Updated `src/components/store/FinishRangeConfigurator.tsx` to a spacious full-width **7-column grid (`7 · 7 · 7 · 4`)** with generous `42px` metallic orbs on `sm+` viewports (`grid-cols-5 sm:grid-cols-7`), while preserving a symmetrical `5×5` grid on `< sm` mobile.
- Switched configurator grid alignment from `items-center` to `lg:items-start`, separated header/pricing from controls with a subtle hairline divider, locked description height (`min-h-[40px]`), and balanced gallery height in `FinishSampleGallery.tsx` (`lg:h-[456px]`) so left photography and right Buy Box align cleanly above the fold.

## [0.9.0] — 2026-12-23 (Full 25-Shade PVD Glossy & PVD Matte Configurators + Unified Finish Architecture)

### Added

- Created `src/features/catalog/shades.ts` containing all **25 Mirror Gloss shades (`G01–G25`)**, **25 PVD Matte shades (`M01–M25`)**, and **10 Antique shades (`A01–A10`)** calibrated against the official Gatimaan catalog sheets (24 K Gold through Black Gold), distinct physical surface shaders in `buildShadeOrbBackground` (crisp specular mirror window glint for Glossy, diffused powder-satin glow for Matte, brushed metallic grain for Antique), and calibrated live preview filters (`grayscale` + `mix-blend-color` / `soft-light`) across greens, wines, reds, coppers, bronzes, and blacks.
- Extended `resolveCartLineDisplay` in `src/features/catalog/showcase.ts` and unit tests in `tests/unit/showcase.test.ts` to resolve cart items for all 25 Glossy and 25 Matte shades across **500 ml (₹1,749)**, **1 Ltr (₹2,899)**, and **5 Ltr (₹11,999)** pack sizes.

### Changed

- Unified configurator, review showcase, and below-the-fold documentation components into parameterized `FinishRangeConfigurator.tsx`, `FinishReviewsSection.tsx`, and `FinishBelowFoldDetails.tsx` serving `/collections/pvd-glossy`, `/collections/pvd-matte`, and `/collections/antique-finishes` from `src/app/(store)/collections/[slug]/page.tsx` with zero duplicated logic.

### Removed

- Deleted superseded single-family components `AntiqueRangeConfigurator.tsx`, `AntiqueReviewsSection.tsx`, and `AntiqueBelowFoldDetails.tsx`.

## [0.8.0] — 2026-12-23 (Bespoke Illustrated Application Storyboard, Visual FAQ Desk & Reviews Showcase)

### Added

- Created `src/components/store/ApplicationProcessIllustrations.tsx` featuring three bespoke inline architectural SVG illustrations (**Prep & Degrease**, **15-Min PVD Spray Transition**, and **Clear Lock Diamond Shield**) plus a 4-badge technical icon strip (`Layers`, `Clock`, `Sparkles`, `Shield`).
- Created `src/components/store/AntiqueReviewsSection.tsx` featuring an interactive `4.9★` pilot rating distribution card alongside three photo-backed architectural site feedback cards with brushed shade orbs (`A02`, `A01`, `A07`), trade roles, and `Helpful` toggles (transparently labeled `Illustrative Layout · Live Verified Sync at Launch`).

### Changed

- Upgraded `src/components/store/AntiqueBelowFoldDetails.tsx` with Lucide icon badges across the trust ribbon, studio benefit chips (`Locks handle wear`, `Pre-clean & mirror polish`, `2-Bottle Metallic Twin`) on companion cards, a bespoke Kanpur Plant Desk vector card (`SupportDeskIllustrationSvg`) opposite elevated white FAQ cards, and thumbnail-swatched finish family switcher pills.

## [0.7.1] — 2026-12-23 (Compact Light-Surface Below-Fold Refinement)

### Changed

- Refined `src/components/store/AntiqueBelowFoldDetails.tsx` and `src/app/(store)/collections/[slug]/page.tsx` to preserve the serene gallery-white and warm Alabaster aesthetic from the top of `/collections/antique-finishes` all the way down:
  - Reduced the gap between Buy Box and Alabaster verification strip (`pb-8 sm:pb-10`).
  - Combined the 3-step spray process, substrate specification list, and interactive FAQ accordion into a single balanced 12-column light-surface documentation band (~`420px` instead of `1,184px` of dark/light walls).
  - Updated **Recommended Protection & Prep** cards to native `aspect-square` (`1:1`) `object-cover` frames matching the `720x720` studio product photos so bottle caps and sprayers never clip.
  - Replaced the duplicate 3-poster range grid with a sleek single-row Steel Coat® family switcher.

## [0.7.0] — 2026-12-23 (Architectural Below-Fold Redesign & Dummy Reviews Removal)

### Removed

- Deleted `src/components/store/AntiqueReviewsPreview.tsx` completely per user review feedback (`"remoev that dumy thing to"`), eliminating placeholder review cards from `/collections/antique-finishes`.

### Changed

- Restructured `/collections/antique-finishes` in `src/app/(store)/collections/[slug]/page.tsx` so full-bleed editorial sections alternate architectural surfaces seamlessly below the Buy Box without stacked grey borders.
- Rebuilt `src/components/store/AntiqueBelowFoldDetails.tsx` with 5 cohesive bands matching the brand's Obsidian/Champagne/Alabaster design grammar:
  - **Alabaster Spec Ribbon**: Hairline-divided verification strip (`Kanpur Plant Direct`, `15-Min Touch-Dry`, `48-Hr Dispatch`, `100% GST Billing`) replacing colored circular icons.
  - **Obsidian Application Showcase**: Two-column darkroom gallery (`/preview/why-plant-hq.webp`) paired with Champagne-numbered `01 / 02 / 03` site-spray steps (`Applied in Three Clean Passes`) and substrate technical metadata.
  - **Unboxed Topcoat & Prep Shelf**: Gallery studio product frames with unboxed price/SKU rows and full-width `Add to Bag` CTAs.
  - **Asymmetric Split FAQ**: Sticky left editorial headline + engineer WhatsApp link opposite an interactive Alabaster accordion.
  - **Full-Bleed Dark Overlay Finish Posters**: `PVD Glossy`, `PVD Matte`, and `Metallic Twin` architectural hardware posters leading cleanly into the Obsidian footer.

## [0.6.5] — 2026-12-23 (Conversion Order Optimization, Connected 3-Step Track & Solid Review Cards)

### Changed

- Upgraded the **Apply in Three Clean Steps** section in `AntiqueBelowFoldDetails.tsx` with a horizontal connecting hairline track and circular Obsidian-and-Champagne step icon badges (`Sparkles`, `Paintbrush`, `Shield`).
- Extracted `src/components/store/AntiqueReviewsPreview.tsx` and moved **Customer Reviews** directly above Cross-Sell & FAQs (right after Verification + Application Steps) following high-converting PDP trust placement.
- Upgraded review card UI from dashed placeholder wireframes to crisp solid gallery cards with avatar initials, project tags, `5★` brass ratings, and brushed shade swatches (keeping explicit `Preview Layout · Live at Launch` transparency).

## [0.6.4] — 2026-12-23 (Iconic Credibility Row, Proper Product Cards & Preview Review Layout)

### Changed

- Replaced the boxed manufacturer strip in `AntiqueBelowFoldDetails.tsx` with a borderless 4-column credibility row featuring `lucide-react` icons in semantic trust tints (`Factory`, `Truck`, `ShieldCheck`, `Headset`).
- Separated the crowded spec/FAQ pair into a spacious horizontal 3-step guide and an open single-column FAQ accordion (`max-w-[820px]`).
- Upgraded **Recommended Protection & Finishes** and **Explore Other Finishes** to proper full-bleed `aspect-[4/3]` vertical e-commerce cards (reusing `FLAGSHIP_PRODUCTS` and `FINISH_FAMILY_CARDS`).
- Added a transparently badged **Customer Reviews (`Sample UI Preview`)** 3-card row below the FAQ (zero fabricated buyer claims).
- Removed the `Popular Shades` pill ribbon from `SiteFooter.tsx` (`<footer>` now opens cleanly with the 2px brass border).

## [0.6.3] — 2026-12-22 (Priority CTA Color Contrast, Below-Fold Proof/Specs/Cross-Sell & Cart Promo Box)

### Added

- Created `src/components/store/AntiqueBelowFoldDetails.tsx` below the fold on `/collections/antique-finishes`: 4-column verifiable Kanpur manufacturer proof strip, 3-step application guide & metal compatibility specs, expandable native `<details>` FAQ, companion Clear Lock / Glossic™ quick-add cards, and cross-links to other finish families (keeping first screen minimal while rewarding scroll).
- Created `src/components/store/CartCouponBox.tsx` wired to `/api/coupons/validate` inside `CartView.tsx` (`/cart`) so promo/trade codes apply cleanly in bag without cluttering the PDP.

### Changed

- Differentiated button priority in `AntiqueRangeConfigurator.tsx`: selected Size pill now uses a subtle `#F6F5F2` outlined state (`border-[1.5px] border-ink bg-surface`) while **`Add to Bag`** owns solid Brushed Copper (`bg-copper hover:bg-navy-deep`) and `Order on WhatsApp →` uses muted heritage green text (`text-[#1F5136]`).

## [0.6.2] — 2026-12-22 (Apple/Aesop-Minimal Antique Buy Box — Pure Swatch Orbs & Calm Copy)

### Changed

- Removed visual clutter from `AntiqueRangeConfigurator.tsx` (`src/features/catalog/showcase.ts`): deleted `GST incl. · 48-hr Kanpur dispatch` helper line, deleted `Tap any shade to preview · ★ = Popular`, removed `★` stickers stamped on swatches, replaced 20 repetitive words beneath circles with 10 pure brushed metallic orbs + dynamic `Color — [Name] ([Code])` hover/active readout, removed sample caption pill overlay, tightened size pills to `1 Ltr Kit` / `500 ml` / `5 Ltr`, and simplified `Add to Bag` button text.

## [0.6.1] — 2026-12-22 (Customer-First Hierarchy, Popular Choice Cues & Single-Primary CTA)

### Changed

- Streamlined `AntiqueRangeConfigurator.tsx` (`src/features/catalog/showcase.ts`) for maximum conversion clarity on pure white (`#FFFFFF`): replaced repeated spec/description paragraphs with one scannable **`Best for:`** project guide per shade (`A01–A10`), added **`★ Popular Choice`** markers (`A01`, `A02`, `A07`) so first-time buyers immediately see top architectural sellers, consolidated the Buy Box dividers, promoted **`Add to Bag — ₹X`** (or **`Get Kanpur Rate on WhatsApp →`** for unpriced batch sizes) as the single dominant CTA, and demoted WhatsApp/GST quote + `View Bag (N) →` to calm secondary links underneath.

## [0.6.0] — 2026-12-22 (Standard High-Conversion E-Commerce PDP Layout for Antique Series)

### Changed

- Redesigned `AntiqueRangeConfigurator.tsx` to follow a clean flagship e-commerce split (**Product Image Gallery on Left | Pure-White Buy Box on Right**) fitting above the fold: removed the beige background box behind color swatches, unified title (`A01 · Antique Gold`), live total price (`pricePaise * qty`), stock/dispatch status, 10 brushed circular finish swatches, pack size pills (`1 Ltr Kit`, `500 ml Trial`, `5 Ltr Bulk`), interactive quantity stepper (`− 1 +`), `Add to Bag` / `Request GST Quote →`, `Order on WhatsApp →`, and `View Bag (N) →` cleanly into one cohesive buyer flow.

## [0.5.9] — 2026-12-22 (Studio Craft Polish & Live Shade Photo Tinting on Antique PDP)

### Changed

- Elevated `AntiqueRangeConfigurator.tsx` UI craft & ergonomics: framed the 10 shade circles inside a balanced warm `#F6F5F2` studio pad (`bg-surface`) matching the right gallery height, upgraded brushed metallic orbs with multi-layer directional grain & specular shadows, switched thumbnail #3 to `/preview/space-lobby-hq.webp`, added live per-shade CSS finish modulation (`sampleFilter` on `ANTIQUE_SHADES`) so clicking shades like `Antique Silver` or `Antique Copper` visibly updates the sample metal hardware photo, and added dynamic `View Bag (N) →` + price note alignment.
- Extended `StoreImage.tsx` cleanly to merge optional `style` props alongside `objectPosition`.

## [0.5.8] — 2026-12-22 (Above-the-Fold Zero-Duplication Antique Series PDP)

### Changed

- Compacted `/collections/antique-finishes` (`src/components/store/AntiqueRangeConfigurator.tsx` & `src/app/(store)/collections/[slug]/page.tsx`) so the entire product configurator — color circles (`A01–A10` on left), sample photos + thumbnails (right), single shade title/description, pack size selector, live price, `Add to Bag`, `Order on WhatsApp`, and `View Bag` — fits cleanly on the first screen (`1366×768` / `1440×900`) with zero repeated shade titles or filler copy.

## [0.5.7] — 2026-12-22 (Decluttered Gallery Layout for Antique Finishes)

### Changed

- Simplified `src/components/store/AntiqueRangeConfigurator.tsx` and `/collections/antique-finishes`: removed nested card boxes and the 7-tab category bar above the configurator; placed the 10 borderless circular metallic color swatches on the left, multi-angle real sample photography (`poster-antique-hq.webp`, `space-hardware-hq.webp`, `why-plant-hq.webp`) on the right, and placed shade description, pack size selector, live price, and action buttons cleanly below.

## [0.5.6] — 2026-12-22 (Interactive 10-Shade Antique Range Configurator)

### Added

- Added all 10 verified Steel Coat® Antique Series shades (`A01 Antique Gold` through `A10 Old Brass`) and pack options (`1 Ltr Kit` at `₹3,799`, `500 ml Trial`, `5 Ltr Bulk`) in `src/features/catalog/showcase.ts`, with cart resolution (`antique-a01-1ltr-kit` .. `antique-a10-1ltr-kit`) inside `resolveCartLineDisplay`.
- Built `src/components/store/AntiqueRangeConfigurator.tsx` and mounted it on `/collections/antique-finishes`: clicking **Antique Finishes** immediately presents all 10 brushed-metal shade swatches, live selected orb stage, pack size selector, live currency display, `Add to Bag` (persisting chosen shade in cart), `Order on WhatsApp`, `Request GST Quote`, and `View Shopping Bag` actions.

## [0.5.5] — 2026-12-22 (White GI Architectural Intro Curtain Animation)

### Added

- Added `src/components/motion/SiteIntroCurtain.tsx` and GPU-only parted-seam keyframes in `src/app/globals.css`: a minimal pure-white `#FFFFFF` architectural opening where the central vertical divider draws open, the `GI` monogram (with subtle metallic glint sweep) and `GATIMAAN INDUSTRIES` part cleanly outward above a 1px champagne rule, and the white curtain lifts upward smoothly (~1.58s total) with zero Skip button or subtitle clutter.

## [0.5.4] — 2026-12-22 (Desktop Swatch Pill Placement & Development Status Section)

### Changed

- Moved the desktop Hero swatch selector pill from the isolated bottom-right image corner cleanly below the left editorial headline/CTA/metrics stack in `HeroSwatchSelector.tsx` and `HeroSwatchPill.tsx`, keeping the right-side staircase showcase completely unobstructed and aligned with the scroll fade-out.
- Replaced sections 5–8 on `/` (`FlagshipProductsSection`, `SpacesGallerySection`, `BulkQuoteDesk`, `Bonded in Three Steps`) with a single clean `InDevelopmentSections` grid (`src/components/store/InDevelopmentSections.tsx`) clearly indicating each section is still in development and will be completed soon, preserving anchor IDs (`#products`, `#spaces`, `#bulk-trade`, `#how-it-works`).

## [0.5.3] — 2026-12-22 (Vercel `.next/static` Immutable CSS Budget Detection)

### Fixed

- Updated `scripts/check-bundle-budget.mjs` to scan all subdirectories under `.next/static/` recursively (covering Next.js 16's `.next/static/immutable/` layout on Vercel as well as `static/chunks/` and `static/css/`).
- Excluded `.vercel` build metadata directory in `scripts/scan-secrets.mjs` (matching `.gitignore`).

## [0.5.2] — 2026-12-22 (Pre-Launch Vercel Showcase Build Gate — Zero Fake Keys)

### Changed

- Updated `scripts/verify-env.mjs` so a Vercel Production deploy with **0 commerce secrets configured** succeeds in Pre-Launch Showcase Mode (building the public storefront cleanly while `/api/*` transactional routes and `/admin/*` auth remain strictly fail-closed via `src/config/env.ts` `getServerEnv()`).
- Preserved strict all-or-nothing enforcement whenever `VERIFY_ENV_STRICT=true` or at least 1 service secret is configured in `VERCEL_ENV=production` (preventing half-configured live checkout or weak `@gmail.com`/`resend.dev` sender deploys).

### Added

- Added `tests/unit/verify-env.test.ts` covering showcase mode, partial-config block, strict flag, custom-domain email check, and full-env pass.

## [0.5.1] — 2026-12-22 (Restrained Luxury Motion: Fade-Out Hero Curtain, Faster Reveals & No Flashy Streaks)

### Changed

- Added scroll-linked depth choreography (`rAF`, zero React re-renders) in `src/components/store/HeroSwatchSelector.tsx`: the pinned Hero photo stays deeply anchored with subtle scale + Obsidian dimming while the Hero headline/CTA gently lift and fade out before the rising white sheet can slice across the text.
- Removed the flashy diagonal white sheen streak (`.btn-lux::after`) and bouncy `-4px` card jump (`.card-lux:hover`) in `src/app/globals.css`, replacing them with calm, restrained transitions, tactile press scale, subtle border/shadow polish, and crisp arrow glides.
- Tightened `.reveal-base` to `440ms` / `12px` travel (`threshold: 0.04`), removed the sluggish nested `<Reveal>` inside `#why-us`, trimmed staggers to `40–45ms`, softened the rising sheet top shadow (`shadow-[0_-10px_32px_rgba(14,14,16,0.16)]`), and slimmed `ScrollProgressBar` to `1px`.

## [0.5.0] — 2026-12-22 (Sticky Hero Curtain-Over Scroll, Staggered Reveals & Luxury Micro-Motion)

### Added

- `src/components/motion/Reveal.tsx` — zero-dependency GPU-only scroll reveal (`IntersectionObserver`, staggered `delayMs`, immediate above-the-fold check, honors `prefers-reduced-motion: reduce`).
- `src/components/motion/ScrollProgressBar.tsx` — whisper-thin `1.5px` Champagne-Brass scroll indicator pinned to the sticky header seam (`rAF`-throttled `scaleX`).
- GPU-only motion utilities in `src/app/globals.css`: `.reveal-base` / `.reveal-in`, `.btn-lux` diagonal sheen sweep + tactile press scale, `.card-lux` smooth hover lift, `.nav-link-ux` center-out brass underline, and `scroll-behavior: smooth`.

### Changed

- Pinned `<HeroSwatchSelector />` (`sticky top-[92px] sm:top-[96px] lg:top-[114px] z-0`) so the gleaming staircase image stays fixed in place while the storefront sheet (`relative z-10 bg-white shadow-[0_-24px_60px_rgba(14,14,16,0.36)]`) and `SiteFooter` (`relative z-10`) glide smoothly up over it.
- Added `scroll-mt-[104px] lg:scroll-mt-[126px]` anchor offsets across `#finishes`, `#why-us`, `#products`, `#bulk-trade`, and `#how-it-works`.
- Added staggered scroll reveals, button sheen sweeps, image hover zooms, caption glides, and chip lifts across `page.tsx`, `HeroCopyBlock`, `SiteHeader`, `SiteFooter`, `FlagshipProductsSection`, `SpacesGallerySection`, and `BulkQuoteDesk`.

## [0.4.4] — 2026-12-22 (Mobile Option C: Compact CTA, Richer Bottom Shadow & Larger Type)

### Changed

- Applied Option C to mobile Hero (`src/components/store/HeroCopyBlock.tsx`, `src/components/store/HeroSwatchSelector.tsx`):
  - Shifted mobile crop to `object-[96%_36%]` (and `sm:max-lg:scale-[1.30]`) so the bright left gold handrail loop stays off-screen and the headline sits cleanly over dark granite steps while keeping the upper staircase wide open.
  - Switched mobile `CHOOSE YOUR FINISH →` from full-width bar to a sleek compact left-aligned white button (`h-[44px] w-auto px-6 rounded-[2px] bg-white/96`) with soft depth shadow (`shadow-[0_12px_30px_rgba(0,0,0,0.48)]`), opening up the lower-right staircase.
  - Deepened the multi-stop Obsidian bottom shadow scrim (`48%` → `0.78` at `74%` → `0.95` at `86%` → `1.0` at `100%`) and strengthened headline `text-shadow` (`0 3px 22px rgba(0,0,0,0.62)`).
  - Increased mobile type legibility (`<h1>` `33px`, metrics `15px` values / `10px` labels, `max-w-[330px]`).

## [0.4.3] — 2026-12-22 (Cleaner Mobile Hero: Bottom-Anchored Copy, No Guide Link & Compact Metrics)

### Changed

- Hid `See 3-step guide` strictly on mobile (`hidden lg:inline-flex` in `src/components/store/HeroCopyBlock.tsx`; desktop `lg+` unchanged).
- Made the 3-column mobile proof metrics (`60+ / PVD Shades`, `15 min / Touch-Dry`, `3 / Pack Sizes`) compact (`13.5px` values, `9.5px` labels, `max-w-[310px]`, tighter vertical padding).
- Expanded mobile Hero to full-screen (`min-h-[calc(100svh-92px)]`), anchored the copy block flush at the very bottom (`pb-5`), delayed the Obsidian scrim start to `50%`, and shifted crop to `object-[86%_44%]` so the gleaming staircase stays wide open and unobstructed with zero dark left wall.

## [0.4.2] — 2026-12-22 (Hero Typography Harmony, Monochrome White CTA & 3-Column Metrics)

### Changed

- Extracted `src/components/store/HeroCopyBlock.tsx` so both hero files remain well under the `300`-line cap.
- Unified the Hero copy block (`src/components/store/HeroCopyBlock.tsx`) across desktop and mobile:
  - Removed the competing gold `60+ Shades` tint and olive-brass desktop CTA so the animated metal phrase (`Into Mirror Gold` / `Rose Gold` / `Mirror Copper` / `Matte Black`) owns the single color accent in the Hero.
  - Promoted the primary CTA to crisp solid white (`#FFFFFF` / `#0E0E10` ink) with subtle hover arrow glide (`→`) on **both** desktop and mobile.
  - Replaced the `text-decoration: underline` slicing the `"g"` descender in `"See 3-step guide"` with a clean `border-b border-white/35 pb-0.5` rule.
  - Reordered hierarchy to **Headline → Action → Proof**: scaled desktop `<h1>` to `58px` (`leading-[1.03]`, `-0.035em`), moved specs below the CTA, and replaced the middot string with a crisp 3-column architectural hairline `<dl>` (`60+` / `PVD Shades`, `15 min` / `Touch-Dry`, `3` / `Pack Sizes`).

## [0.4.1] — 2026-12-22 (Mobile Layout 1 Poster + Full-Width CTA + Softer Header)

### Changed

- Rebuilt the mobile Hero (`< lg`) into locked **Layout 1 — Poster + Full-Width CTA** keeping the full 3-line headline (`Turn Plain Steel / Into Mirror Gold / In One Afternoon.`):
  - Moved the compact smoked-glass 4-bead pill calmly into the **top-right corner** (`top-4 right-4`) with active-finish-matched circular timer arc (`MOBILE_RING_COLORS`) so nothing sits over the curved handrail.
  - Deepened the velvety Obsidian bottom scrim + added subtle `text-shadow` on `<h1>` for crisp legibility over diagonal metal lines.
  - Replaced the wrapped subtitle (`"Spray on site. No removal. Clear Lock protected."`) with one crisp line: `60+ Shades · 15 Min Touch-Dry · 3 Pack Sizes` (zero orphan wraps).
  - Made mobile `CHOOSE YOUR FINISH →` a **full-width solid white thumb button** (`#FFFFFF` / `#0E0E10`, zero brass-vs-copper clash) with centered `See 3-step guide` underneath (desktop `lg+` retains its side-by-side Champagne-Brass CTA and bottom-right white pill).
- Softened top-bar and header borders (`CurrencySwitcher` `border-white/18`, `BagCountLink` & `MobileNavToggle` `border-black/14`).

## [0.4.0] — 2026-12-22 (Obsidian & Brushed Champagne Rebrand + Variant 1 Mobile Hero)

### Changed

- Rebranded the entire storefront theme from Prussian Navy & Orange-Copper to **Obsidian & Brushed Champagne** (`src/app/globals.css`, `docs/DESIGN_SYSTEM.md`):
  - `#0E0E10` Obsidian (`--color-navy-deep`), `#141416` primary dark/ink (`--color-navy` / `--color-ink`), `#1E1E21` sub-strip (`--color-navy-mid`)
  - `#826128` Brushed Champagne-Brass CTA fill (`5.69:1` WCAG AA+ with white text), `#9E7B3A` decorative brass underlines/borders (`--color-brass`), `#DFC487` dark-surface highlight (`11.37:1` AAA)
  - `#F6F5F2` Warm Gallery Stone surface, `#E4E1DA` linen hairline dividers, `#5E5D59` muted copy (`6.59:1` AA)
- Removed all remaining hardcoded navy/orange hexes across `SiteHeader`, `SiteFooter`, `BagCountLink`, `MobileNavToggle`, `page.tsx`, `BulkQuoteDesk`, `FlagshipProductsSection`, `SpacesGallerySection`, `CartView`, and `HeroSwatchSelector` (semantic token aliases preserved for zero-break compatibility across all routes).
- Rebuilt the mobile/tablet Hero (`< lg`) as locked **Variant 1 — Full-Bleed Poster (Left-Aligned Editorial)** with a wall-free metal crop across `320px`–`1023px`, smooth Obsidian bottom scrim, translucent smoked-glass 4-bead swatch pill (`HeroSwatchPill.tsx`) directly above the left-aligned headline, single-row CTA + guide link, and single-line `60+ Shades · 15 Min Touch-Dry · 3 Pack Sizes`.

### Verified

- Zero leftover old navy/orange hex codes across `src/`.
- `npm run verify` exited `0` (`eslint --max-warnings=0`, `tsc --noEmit`, `5` test files / `26` unit tests, `next build`, `public/` `983.6 KB / 1024.0 KB`, CSS `10.3 KB gzip`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS`).

## [0.3.2] — 2026-12-22 (Per-Letter Hero Animation, Minimal Swatch Pill & Mobile Home Polish)

### Changed

- Upgraded the Hero headline transition in `src/components/store/HeroSwatchSelector.tsx` and `src/app/globals.css` to **staggered per-letter kinetic animation** (`heroCharOut` / `heroCharIn`, keeping `"Into "` anchored while each finish character rises with a `28ms` stagger and specular-to-metal `color` ripple, preserving subpixel sharpness on Manrope Light + screen-reader-safe `sr-only` phrase text).
- Removed redundant shade text and divider line from `src/components/store/HeroSwatchPill.tsx` so the S1 selector renders as a compact, frosted jewel-like bead bar (`~162px` mobile / `~164px` desktop) with the active circular progress arc and native hover `title` / `aria-label` tooltips.
- Refined mobile (`390×844`) homepage layout:
  - Zoomed and shifted mobile Hero photo framing (`max-lg:scale-[1.18] max-lg:origin-[98%_54%] object-[100%_48%]`, `h-[270px]`) so gleaming curved steel fills the phone stage instead of dark empty wall.
  - Switched the mobile Trust Ribbon (`src/app/(store)/page.tsx`) to balanced 2-tier `2×2` cells so all 4 verified facts sit cleanly above the fold with zero orphan word wraps.
  - Stacked companion category links cleanly on mobile (`flex-col sm:flex-row`) without a leading middot (`·`) wrap.
  - Slightly lifted the bottom scrim start on the `"Hotels & Lobbies"` bento card (`src/components/store/SpacesGallerySection.tsx`) for sharper eyebrow contrast over sunlit balusters.

### Verified

- `npm run verify` exited `0` (`eslint --max-warnings=0`, `tsc --noEmit`, `5` test files / `26` unit tests, `next build`, `public/` `983.6 KB / 1024.0 KB`, CSS `10.5 KB gzip / 8.9 KB br`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS`).
- Live browser audit (`http://localhost:3000/`, `0` console/hydration errors, `0` failed requests) verified the compact textless pill, staggered `"Rose Gold"` character roll, full `390×844` mobile above-the-fold Hero + Trust Ribbon (`final_step_170.png`), and clean full-page scroll with zero horizontal overflow.

## [0.3.1] — 2026-12-22 (Hero v2 Staircase, Liquid-Metal Sweep & Kinetic Headline Roll)

### Changed

- Replaced all 4 Hero background WebPs with the sharper, newer curved glass staircase master (`pvd_luxury_hero_banner_v2_1797920145004.jpg`, bare brushed stainless steel foreground handrail sweeping into coated PVD):
  - `hero-v2-gold.webp` (`81.0 KB`, subtle `f/11` metal sharpening)
  - `hero-v2-rose.webp` (`74.9 KB`, pixel-locked 18K champagne-rose metallic reflectance grade — `0.000px` drift)
  - `hero-v2-copper.webp` (`72.5 KB`, pixel-locked burnished PVD copper grade — `0.000px` drift)
  - `hero-v2-black.webp` (`71.8 KB`, aligned Satin Matte Black PVD render — `leftWallMAD=1.55 / graniteMAD=1.72`)
  - Removed previous `hero-gold-u.webp` / `hero-*-hq.webp` assets (`public/` total `983.6 KB / 1024.0 KB`).
- Replaced the flat Hero cross-fade with a choreographed `1250ms` **feathered liquid-metal coating sweep** (`mask-image` gliding left-to-right along the handrail direction + whisper-soft `soft-light` studio sheen confined strictly to the metal zone) using dual keyframe names (`heroCoatSweepA`/`B`) so permanently mounted `<Image>` layers never remount or flicker.
- Added masked vertical **kinetic headline roll** + **one-shot metallic specular shimmer** on the colored phrase (`Into Mirror Gold` → `Into Rose Gold` → `Into Mirror Copper` → `Into Matte Black`) synchronized with the steel sweep.
- Extracted `src/components/store/HeroSwatchPill.tsx` with a masked vertical label roll and a subtle Swiss-watch circular progress arc around the active swatch bead (pauses on hover/focus, resets cleanly to `9s` after manual clicks).

### Verified

- `npm run verify` exited `0` (`eslint --max-warnings=0`, `tsc --noEmit`, `5` test files / `26` unit tests, `next build`, `public/` `983.6 KB / 1024.0 KB`, CSS `10.4 KB gzip / 8.9 KB br`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS` across `133` files).
- Live browser check (`http://localhost:3000/`, `0` console/hydration errors, `0` failed requests, `0` old hero asset requests) verified all 4 `hero-v2-*.webp` assets, mid-transition text roll, `Matte Black` & `PVD Copper` settles, single-line `Into Mirror Copper` on desktop & `390×844` mobile, and active swatch progress ring (`final_step_127.png`).

## [0.3.0] — 2026-12-22 (Upper-Framed PVD Glossy Card, Auto-Cycling Hero & Clearer Spec Line)

### Changed

- Replaced `public/preview/poster-glossy-hq.webp` (`48.0 KB`) with upper-framed `public/preview/poster-glossy-v3.webp` (`760×1013`, `33.5 KB`) featuring a mirror-polished 24K gold lever handle in the top ~45% above unobstructed dark fluted bronze paneling so card text and buttons never cover the hardware on mobile or desktop (`public/` total `983.4 KB / 1024.0 KB`).
- Updated the Hero spec line in `src/components/store/HeroSwatchSelector.tsx` to **`60+ Shades · 15 Min Touch-Dry · 3 Pack Sizes`** (single clean line on both `390×844` mobile and `1440×900` desktop).
- Added pure-React automatic cycling across `Sunlight Gold → Rose Gold → PVD Copper → Matte Black` (`4.5s` per shade via `780ms` optical cross-dissolve, `9s` pause after manual swatch click, pauses on hover/focus, and honors `prefers-reduced-motion: reduce`), removing unused `auraColor` metadata and switching `useRef`/`Date.now()` to a clean `setTimeout` state machine.
- Aligned finish card subtitle wrapping (`hidden xl:inline` / `block xl:inline`) in `src/app/(store)/page.tsx` so all 4 card titles stay on one baseline across tablet, laptop, and desktop widths.

### Verified

- `lint` (`--max-warnings=0`), `typecheck`, `test:unit` (`5` files / `26` tests), `build`, `bundle-budget` (`public/` `983.4 KB / 1024.0 KB`, CSS `9.8 KB gzip`, Root JS `110.9 KB br / 130.1 KB gzip`), and `scan-secrets` (`132` files) exited `0`.
- Live browser check (`http://localhost:3000/`, `0` console/hydration errors, `0` failed requests) confirmed auto-cycling (`Sunlight Gold` → `Rose Gold`), manual `PVD Copper` pause (`5.5s`), single-line mobile spec copy, and clean `PVD Glossy` hardware clearance on mobile `390×844` (`final_step_110.png`).

## [0.2.9] — 2026-12-22 (Hero Clarity Fix — Removed Aura Haze, GPU Blur & `q=92` Master)

### Fixed

- Removed hazy `radial-gradient` aura overlay and permanent `will-change-[opacity,transform]` on resting hero layers in `src/components/store/HeroSwatchSelector.tsx` (eliminating contrast washout and GPU bitmap softness).
- Replaced `hero-gold-hq.webp` with cache-busted `hero-gold-u.webp` encoded directly from original `hero-s2g-gold.jpg` at `q=92` (`102.4 KB`; `public/` total `997.9 KB / 1024.0 KB`).
- Noted master ceiling: current generated hero JPEGs are natively `1344×756` (1.0 MP) — true 4K zoom sharpness requires real camera photos or 2K/4K upscaled masters uploaded to Supabase Storage.

## [0.2.8] — 2026-12-22 (Direct Crisp Local Preview Delivery — Zero Triple-Transcoding)

### Fixed

- Added `unoptimized={resolved.startsWith('/preview/')}` in `src/components/media/StoreImage.tsx` and `unoptimized` on `HeroSwatchSelector` local preview images so Next.js `/_next/image` stops triple-transcoding pre-optimized `-hq.webp` assets into softer JPEG fallbacks. Production Supabase Storage URLs remain fully optimized through `next/image`.

## [0.2.7] — 2026-12-22 (Mobile Hero Photo Stage & Simplified Spec Line)

### Changed

- Redesigned the mobile (`< lg`) Hero in `src/components/store/HeroSwatchSelector.tsx` into an unobstructed `285px` gleaming staircase photo stage (`object-[76%_38%]`) with floating `S1` white swatch pill dissolving seamlessly into deep `#0B1520` navy copy below (tight `underline-offset-4` on `See 3-step guide`, centered mobile typography; desktop `lg+` unchanged).
- Simplified the Hero spec line from a wrapped 3-part strip to a single clean whisper line: `SS 202 / 304 / 316 · 15 Min Touch-Dry` on mobile (`· 500 ml – 5 Ltr` added on `sm+`).

### Verified

- `lint` (`0` warnings), `typecheck`, and `build` exited `0` (`public/` `968.8 KB / 1024.0 KB`, CSS `9.8 KB gzip`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS`).
- Visually confirmed on both `390×844` mobile (`final_step_92.png`, live Rose Gold switch) and `1440×900` desktop (`0` overflow).

## [0.2.6] — 2026-12-22 (Mobile 390×844 UX Overhaul)

### Changed

- Reduced mobile sticky header from `114.8px` → `92.8px`, bumped `BagCountLink` and `MobileNavToggle` to `44×44px` tap targets, and aligned mobile drawer offset cleanly.
- Refined Hero mobile layout: balanced subtitle (`text-balance`), `28px` thumb-friendly S1 swatch dots, `44px` `"See 3-step guide"` hit area, and non-wrapping spec line items.
- Converted mobile Trust Ribbon (`123.8px` → `86.6px`) and `#finishes` 4 posters (`1,873px` → `791px`) to compact `2×2` grids with clean two-line mobile card metadata (`25 Mirror Shades` / `From ₹1,749`).
- Improved `#products` mobile ergonomics: single-row horizontally swipeable filter tabs (hidden scrollbars via `.no-scrollbar`), compact `4:3` photo box using `object-contain` so bottle caps never clip, `42px` pack-size & `Add to Bag` buttons, and clean static pack-note text on single-size cards.
- Strengthened Spaces Gallery gradient scrims for crisp copper/amber eyebrow contrast over bright photos, raised Bulk Quote Desk `<select>` controls to `44px`, styled read-only quote rows distinctly from inputs, kept phone/WhatsApp CTA single-line, made Popular Shades clickable swipeable chips, and switched Footer to a compact `2-column` mobile grid with clickable `tel:` / `mailto:` / website links.

### Verified

- Mobile `390×844` total scroll height reduced from `12,001.9px` → `9,070.5px` (`-24.4%`) with `0px` horizontal overflow.
- `npm run verify` exited `0` (`lint` 0 warnings, `typecheck`, `test:unit` 5 files / 26 tests, `build`, `bundle-budget` PASS, `scan-secrets` PASS).

## [0.2.5] — 2026-12-22 (High-Resolution `-hq.webp` Homepage Photo Upgrade)

### Changed

- Re-encoded all 19 homepage photos from original untouched master JPEGs into cache-busted `-hq.webp` assets (`public/` = `968.8 KB / 1024.0 KB`): native `1344×756` hero images with subtle metal micro-sharpening, `>2×` retina `760px` finish posters, `1080px` architectural gallery/plant photos, and `720px` studio product shots.
- Enabled `images.qualities: [75, 90, 95]` in `next.config.ts`, set `quality={95}` on `HeroSwatchSelector`, and defaulted `StoreImage` to `quality={90}` so Next.js stops re-crushing metallic gradients down to `q=75`.

### Verified

- `npm run verify` exited `0` (`lint` 0 warnings, `typecheck`, `test:unit` 5 files / 26 tests, `build`, `bundle-budget` PASS, `scan-secrets` PASS).

## [0.2.4] — 2026-12-22 (Full Desktop, Mobile & Multi-Route QA Fix Pass)

### Added

- Accessible mobile navigation drawer (`src/components/layout/MobileNavToggle.tsx`) with `aria-expanded` and `Escape` close.
- Functional shopping bag view (`src/components/store/CartView.tsx`) rendering real added items with thumbnails, SKUs, `+`/`−` quantity controls, Remove, Clear Bag, live currency-converted subtotal, and WhatsApp Trade Desk order link.
- Extracted `src/components/store/SpacesGallerySection.tsx` so 100% of files in `src/` stay `≤ 280` lines (`≤ 300` limit).

### Fixed

- Fixed mobile `390×844` sticky header overflow (`Get Bulk Quote →` hidden on `< sm`), stray mobile top-bar separator dot, and strengthened mobile hero scrim for sharp headline contrast.
- Fixed `#products` filter tabs to compute live counts strictly from rendered cards (`All Featured (6)`, `PVD Finishes (3)`, `Metallic Twin (1)`, `Clear Lock (1)`, `Glossic Care (1)`), eliminating the empty `Combo Kits (2)` state.
- Replaced developer/migration empty states on `/collections/[slug]` with matching real product cards and a clean custom-shade inquiry state on `/collections/antique-finishes`.
- Replaced raw markdown backticks and internal repo paths on `/help`, `/checkout`, `/admin/login`, and 6 `/admin/(protected)/*` pages with clean copy / `<code>` tags.
- Switched `BagCountLink` and `CartView` to React 19 `useSyncExternalStore` hydration guards (clearing `react-hooks/set-state-in-effect` ESLint errors).
- Scoped `'unsafe-eval'` CSP strictly to `NODE_ENV === 'development'` in `next.config.ts` so production stays hardened while dev console stays clean.

### Verified

- `npm run verify` (`lint`, `typecheck`, `test:unit` 5 files / 26 tests, `build`, `check-bundle-budget`, `scan-secrets`) exited `0`.
- Budgets: `public/` `640.4 KB / 1024.0 KB`, CSS `8.9 KB gzip / 7.6 KB br`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS (132 files scanned)`.
- Live re-audit passed at `390×844` mobile (`final_step_110.png` — zero overflow, crisp hero contrast, working drawer, zero dev error badge) and `1440×900` desktop across `/`, `/cart`, `/collections/all`, `/collections/antique-finishes`, `/help`, `/checkout`, and `/admin/login`.

## [0.2.3] — 2026-12-22 (Restored Original Logo, Optical Hero Dissolve & Full-Bleed Finish Cards)

### Changed

- Reverted header/footer logo to the original client `GI` mark (`public/preview/gi-monogram.png`, `public/preview/gi-logo-white.png`) in lossless PNG and removed `src/components/brand/BrandLogo.tsx`.
- Replaced hard-edged `clip-path` wipe and sweep beam in `HeroSwatchSelector` / `src/app/globals.css` with a smooth `780ms` optical cross-dissolve (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle `1.8%` scale settle, soft radial aura shift, and smooth `color` transition on the `Into ...` phrase.
- Replaced `poster-glossy.webp` and `poster-matte.webp` (which had baked bottom dark rectangles) with fresh full-bleed `3:4` architectural fluted-metal photos, cache-busted as `poster-glossy-v2.webp` (`24.8 KB`) and `poster-matte-v2.webp` (`29.7 KB`).

### Verified

- `npm run lint` (`0` warnings), `npm run typecheck`, and `npm run build` exited `0` (`public/` `640.4 KB / 1024.0 KB`, CSS `8.6 KB gzip`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS`).
- Visually confirmed on `http://localhost:3000/#finishes` (`final_step_54.png`): continuous edge-to-edge fluted metal on all 4 cards, crisp restored `GI` logo, `0` failed requests.

## [0.2.2] — 2026-12-22 (Hero Coating Animation, Lighter Poster Scrims & Vector BrandLogo)

### Changed

- Replaced raster `gi-monogram.webp` / `gi-logo-white.webp` (`-13.7 KB` from `public/`) with crisp vector SVG `BrandLogo` (`src/components/brand/BrandLogo.tsx`) featuring a split-bar `GI` monogram, hairline copper datum accent, and stacked `GATIMAAN` / `INDUSTRIES` lockup across both header and footer.
- Upgraded `HeroSwatchSelector` and `src/app/globals.css` with GPU-composited left-to-right PVD reveal wipe (`clip-path` + scale settle), metallic sweep beam, eager preloading of all 4 hero swatches, and shade-matched luminous accent tinting on the animated `Into ...` phrase (respecting `prefers-reduced-motion`).
- Softened the bottom gradient scrim on `#finishes` 4 poster cards (`58% → 70% max`) with subtle text shadow, refined `PVD Matte` focal framing (`50% 25%`), and added subtle border/hover elevation.

### Verified

- `npm run lint` (`0` warnings), `npm run typecheck`, and `npm run build` all exited `0`.
- Budgets: `public/` `590.2 KB / 1024.0 KB`, CSS `8.7 KB gzip / 7.5 KB br`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS (130 files scanned)`.
- Visually confirmed header/footer vector `BrandLogo` and Hero `PVD Copper` live update at `http://localhost:3000/` (`0` failed requests, `0` hydration errors).

## [0.2.1] — 2026-12-22 (Storefront Pixel-Match to Locked Reference v3)

### Changed

- Compressed all 21 locked design-reference photos (`gi-monogram`, `gi-logo-white`, 4 `hero-s2g-*`, 4 `poster-finish-*`, `why-plant`, 6 studio bottle cards, 3 Spaces gallery photos, `bulk-bg`) into retina WebP under `public/preview/` (`603.4 KB` total; `public/` = `603.8 KB`, strictly `< 1024 KB`).
- Extended `src/components/media/StoreImage.tsx` to resolve local `/preview/*` paths cleanly alongside Supabase Storage URLs.
- Rebuilt `SiteHeader`, `SiteFooter`, `HeroSwatchSelector`, `StoreLayout`, and `src/app/(store)/page.tsx` with `DisplayCurrencyProvider`, `BagCountLink`, `FlagshipProductsSection` (filter tabs + pack-size toggles + live Bag add), and `BulkQuoteDesk` (live WhatsApp pre-filled GST quote builder) to match `gatimaan-flagship-navy-copper.html` / `gatimaan-full-v3.jpg` section-for-section.

### Verified

- `npm run lint` (`0` warnings), `npm run typecheck`, `npm run test:unit` (`5` files, `26` tests), and `npm run build` all exited `0`.
- Budgets: `public/` `603.8 KB / 1024.0 KB`, CSS `8.3 KB gzip / 7.1 KB br`, Root JS `110.9 KB br / 130.1 KB gzip`, `scan-secrets` `PASS (129 files scanned)`.

## [0.2.0] — 2026-12-22 (Phases 2–6 — Full Platform Scaffold & Core Implementation)

### Added

- **Phase 2 (Database & Auth):**
  - `supabase/config.toml`, idempotent dev-only `supabase/seed.sql` (HSN codes left `NULL` pending client confirmation), and append-only migrations `0001_extensions_and_helpers.sql` through `0009_atomic_rpcs.sql` enforcing integer paise, RLS on 100% of tables, safe public views (`v_public_*`), deterministic `FOR UPDATE` locking, coupon validation inside `create_order_atomic`, webhook-first `capture_payment_atomic`, `cancel_order_atomic`, `expire_pending_orders_atomic` + `pg_cron` 15-min schedule, `process_return_atomic` + sequential GST credit notes, and `adjust_inventory_atomic`.
  - Supabase helpers (`src/lib/db/{database.types,browser,server,admin}.ts`), server-side RBAC/MFA guard (`src/lib/auth/require-admin.ts`), and Docker-gated integration test suite (`tests/integration/atomic-commerce.test.ts`).
- **Phase 3 (Security, Features & API Routes):**
  - Fail-closed Upstash REST rate limiter (`src/lib/security/rate-limit.ts`), Turnstile verifier (`src/lib/security/turnstile.ts`), constant-time Razorpay HMAC/order helper (`src/lib/payments/razorpay.ts`), order state machine (`src/features/orders/state-machine.ts`), ID-only Zustand cart & wishlist stores, paise shipping calculator, and shared Zod schemas.
  - 12 thin Zod-validated `/api/*` Route Handlers (each `43–102` lines, strictly `≤ 120`): `/api/health`, `/api/cron/expire-orders`, `/api/orders`, `/api/orders/track`, `/api/coupons/validate`, `/api/payments/razorpay/{order,verify,webhook}`, `/api/newsletter`, `/api/inquiries`, `/api/admin/uploads/presign`, `/api/admin/ledger/export`.
- **Phase 4 (RSC Storefront):**
  - Locked Prussian Navy & Copper storefront: `SiteHeader` (`B4` top bar + `CurrencySwitcher` + clean `GI | GATIMAAN / INDUSTRIES`), `SiteFooter` (`NewsletterForm`), `HeroSwatchSelector` (`C1` + `S1` white pill swatches), proof strip, 4 dark-base `3:4` finish poster cards, Why Choose Us, `StoreImage.tsx`, and routes `/`, `/collections/[slug]`, `/products/[slug]`, `/cart`, `/checkout`, `/track-order`, `/about`, `/help`, `/contact`.
- **Phase 5 (Protected Admin Portal):**
  - Empty `/admin/login` form (zero hardcoded passwords or demo autofill buttons) and `requireAdminOrRedirect()`-guarded `/admin/{overview,orders,products,coupons,media,inquiries,analytics,ledger,health}`.
- **Phase 6 (SEO & Tests):**
  - Dynamic `src/app/sitemap.ts` plus unit tests `tests/unit/state-machine.test.ts` and `tests/unit/razorpay-hmac.test.ts`.

### Changed

- Extended `src/lib/security/errors.ts` (`AppError` optional HTTP status override + `errorResponse()` helper) and aligned API routes to the existing `logger` singleton (`src/lib/observability/logger.ts`).
- Removed placeholder `src/app/page.tsx` in favor of `src/app/(store)/page.tsx`.

### Verified

- `npm run format:check`, `npm run lint` (`--max-warnings=0`), `npm run typecheck` (`tsc --noEmit`), `npm run test:unit` (5 files, 26 tests passed), and `npm run build` (`verify-env`, `next build`, `check-bundle-budget`, `scan-secrets`) all exited `0`.
- Budgets: `public/` `0.4 KB / 1024.0 KB`, CSS `7.3 KB gzip / 6.3 KB br (limit 25.0 KB)`, Root JS `110.9 KB br (limit 120.0 KB) · 130.1 KB gzip (limit 150.0 KB)`, secret scan `PASS (125 files scanned)`.
- Note: Remaining live integrations awaiting external credentials / client inputs (`docs/CLIENT_INPUTS.md`) are real Supabase project + Docker migration check, Razorpay live checkout.js modal, Turnstile widget token binding on client forms, Resend React Email JSX delivery, `@react-pdf/renderer` GST invoice/packing slip streaming, and Playwright E2E + Lighthouse CI.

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
