## Summary

<!-- What does this PR change and why? -->

## Phase / Doc References

- Related ADR / Doc / Issue:

## Merge Gate Checklist

- [ ] `npm run verify` passes (`lint --max-warnings=0`, `typecheck`, `test:unit`, `build`, bundle budget, secret scan)
- [ ] Integration tests pass against local Supabase Docker (`npm run test:integration`) if DB/RPC/RLS changed
- [ ] New migrations are append-only in `supabase/migrations/` and `database.types.ts` was regenerated
- [ ] Strict dependency direction honored (`app/` → `features/` → `components/` → `lib/` → `config/`)
- [ ] File sizes respected (`≤ 300` lines component/service, `≤ 120` lines `/api/*` route)
- [ ] No hardcoded secrets, brand strings, `SELECT *`, `localStorage` sensitive state, or fallback hacks
- [ ] Zero raster product/hero images added to `public/` (`public/` `< 1 MB`)
- [ ] Speed budget respected (JS `≤ 120 KB` gzip, CSS `≤ 25 KB` gzip, 2 fonts max, single LCP `priority` image)
- [ ] All 5 UI states handled (loading skeleton, empty, error, offline, success) + `focus-visible:` & Escape key
- [ ] Tested on `390px` mobile viewport and desktop
