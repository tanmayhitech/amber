# Client Inputs Checklist — Gatimaan Industries

> Track every real-world business, tax, catalog, and asset blocker required before live production launch. When answered, update the linked config/migration file and check the box here.

## Brand, Tax & Legal (`src/config/brand.ts`)

- [ ] Exact legal entity name (Proprietorship / Pvt Ltd / LLP) for GST invoices
- [ ] 15-character company **GSTIN** + confirm state code (`09` = Uttar Pradesh)
- [ ] Custom-domain sender email for **Resend** (e.g., `orders@gatimaanindustries.com`) + DNS access for SPF/DKIM/DMARC
- [ ] Official Instagram handle (or confirm none)
- [ ] Vector **SVG** of the original `GI` monogram logo

## Catalog & SKUs (`supabase/migrations/` / seed)

- [ ] Reconcile launch shade counts: live site (`17` listings / `31` SKUs / `7` PVD shades / `1` Antique kit) vs. offline shade cards (`25` Glossy, `25` Matte, `3` Metallic, `10` Antique `A01–A10`)
- [ ] Exact **HSN code(s)** and **GST `%`** (per product family: PVD coatings vs. Glossic polish)
- [ ] Confirm GST-inclusive vs. GST-exclusive catalog pricing (`src/config/commerce.ts`)
- [ ] Remove `13` legacy `-FREE SIZE 1` SKU suffixes & verify `GI17` weight (`1.0 kg` vs `1.1 kg`)
- [ ] Decide status of `Shinex` (`0` SKUs currently)
- [ ] Confirm `lead_time_days` for standard packs vs. `5 Ltr` drums / Antique shades
- [ ] Final camera photos of printed labels (fixing `"CATIMAAN"` typo on rose-gold bottle & `"poshing"` / `"Anti Scretch"` live copy)

## Shipping, Payments & Policies (`src/config/commerce.ts`)

- [ ] **Free-shipping threshold** (if any) & **flat fee / weight-slab courier rates** (paise)
- [ ] Courier DG / liquid-coating rule (surface-only vs. air for `500 ml`–`5 Ltr` packs)
- [ ] **COD enabled?** (`false` prepaid-only vs. `true` with fee/cap)
- [ ] **One unified Return/Replacement window** (live site conflicts: `3 days` vs `30 days`)
- [ ] Manual AWB at launch vs. Shiprocket API credentials
- [ ] Razorpay live account KYC & webhook secret setup (entered directly in Vercel, NEVER committed)
