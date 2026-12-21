import { InquiryForm } from '@/components/store/InquiryForm';
import { BRAND_CONFIG } from '@/config/brand';

export const revalidate = 3600;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Contact &amp; Bulk Trade
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Reach our Kanpur Nagar plant directly for 5 Ltr bulk drums, project shade matching,
            distributor pricing, and GST invoicing queries.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-copper uppercase">
                Plant Address
              </dt>
              <dd className="mt-1 text-ink">
                {BRAND_CONFIG.address.line1}, {BRAND_CONFIG.address.line2},{' '}
                {BRAND_CONFIG.address.city}, {BRAND_CONFIG.address.state} —{' '}
                {BRAND_CONFIG.address.pincode}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-copper uppercase">
                Phone / WhatsApp
              </dt>
              <dd className="mt-1 font-semibold text-navy tabular-nums">
                {BRAND_CONFIG.phoneDisplay}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.08em] text-copper uppercase">
                Email
              </dt>
              <dd className="mt-1 font-medium text-navy">{BRAND_CONFIG.supportEmail}</dd>
            </div>
          </dl>
        </div>

        <section id="bulk" className="scroll-mt-28 border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">Request a Bulk / GST Quote</h2>
          <InquiryForm />
        </section>
      </div>
    </div>
  );
}
