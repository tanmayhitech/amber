import { BRAND_CONFIG } from '@/config/brand';
import { WHY_CHOOSE_ITEMS } from '@/features/catalog/showcase';

export const revalidate = 3600;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
        About {BRAND_CONFIG.name}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
        Based at {BRAND_CONFIG.address.line1}, {BRAND_CONFIG.address.line2},{' '}
        {BRAND_CONFIG.address.city}, {BRAND_CONFIG.address.state} — {BRAND_CONFIG.address.pincode},
        Gatimaan Industries formulates Steel Coat™ PVD coatings and Glossic™ surface care for
        stainless steel fabricators, elevator firms, architects, and retail maintenance buyers.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_ITEMS.map((item, idx) => (
          <div key={item.title} className="border-t-2 border-navy pt-5">
            <p className="text-xs font-bold text-copper tabular-nums">0{idx + 1}</p>
            <h2 className="mt-2 font-display text-lg font-bold text-ink">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
