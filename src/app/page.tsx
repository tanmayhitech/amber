import { BRAND_CONFIG } from '@/config/brand';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1260px] flex-col justify-center px-8 py-16">
      <div className="max-w-2xl border-l-2 border-copper pl-6">
        <p className="text-xs font-semibold tracking-[0.12em] text-copper uppercase">
          {BRAND_CONFIG.name} · {BRAND_CONFIG.dispatchWindowLabel}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          Foundation Ready
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Next.js App Router, strict TypeScript, Tailwind CSS v4 tokens, split CSP, unit tests, and
          CI guards are initialized. Next up: Phase 2 database migrations and Phase 4 locked Hero C1
          storefront build.
        </p>
        <p className="mt-6 text-sm text-ink tabular-nums">
          {BRAND_CONFIG.address.city}, {BRAND_CONFIG.address.state} · {BRAND_CONFIG.phoneDisplay}
        </p>
      </div>
    </main>
  );
}
