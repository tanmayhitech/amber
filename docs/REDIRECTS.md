# Legacy URL Redirect Map (301/308) — Gatimaan Industries

> Before DNS cutover from the old `gatimaanindustries.com` site, export every indexed URL from Google Search Console + the old sitemap and map it below AND inside `next.config.ts` `redirects()`.

| Old URL Pattern                | New Canonical URL         | Status | Verified           |
| :----------------------------- | :------------------------ | :----- | :----------------- |
| `/home`                        | `/`                       | `308`  | Pending GSC export |
| `/shop`                        | `/collections/all`        | `308`  | Pending GSC export |
| `/products/*` _(legacy slugs)_ | `/products/<new-slug>`    | `308`  | Pending SKU export |
| `/category/*` _(legacy slugs)_ | `/collections/<new-slug>` | `308`  | Pending GSC export |
| `/contact-us`                  | `/contact`                | `308`  | Pending GSC export |
| `/about-us`                    | `/about`                  | `308`  | Pending GSC export |

_(Rule: Never ship dead 404s for indexed URLs. Test redirects in Vercel Preview before flipping DNS.)_
