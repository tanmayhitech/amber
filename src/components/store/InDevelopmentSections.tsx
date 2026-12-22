import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { BRAND_CONFIG } from '@/config/brand';

const UPCOMING_SECTIONS = [
  {
    id: 'products',
    title: 'Shop Flagship Formulations',
    summary:
      'Direct pack-size selection and online checkout for PVD, Metallic Twin, Clear Lock, and Glossic Care.',
  },
  {
    id: 'spaces',
    title: 'Where Steel Coat Transforms Spaces',
    summary:
      'Architectural installation showcase for hotel lobbies, luxury residences, door hardware, and workshops.',
  },
  {
    id: 'bulk-trade',
    title: '5 Ltr Bulk & GST Quote Desk',
    summary:
      'Automated batch pricing and shade-card estimator for commercial 5 Ltr bulk drums and recurring supply.',
  },
  {
    id: 'how-it-works',
    title: 'Bonded in Three Steps',
    summary:
      'Full illustrated surface-prep, spray application, and Clear Lock sealing guide from our Kanpur plant.',
  },
] as const;

export function InDevelopmentSections() {
  return (
    <section
      aria-label="Upcoming sections in development"
      className="border-b border-line bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <Reveal className="mb-7 text-center sm:mb-9">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-copper uppercase">
            In Active Development
          </p>
          <h2 className="mt-1.5 font-display text-[26px] font-light tracking-[-0.025em] text-ink text-balance sm:text-[34px]">
            More Sections <strong className="font-bold">Coming Soon</strong>
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-[13.5px] text-muted text-balance sm:text-[14.5px]">
            The sections below are still in development and will be completed soon. Finish ranges
            above remain available for browsing.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {UPCOMING_SECTIONS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 40}>
              <div
                id={item.id}
                className="flex h-full scroll-mt-[104px] flex-col justify-between border border-dashed border-[#CFCBC2] bg-surface p-5 sm:p-6 lg:scroll-mt-[126px]"
              >
                <div>
                  <span className="inline-block bg-navy-deep px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-copper-soft uppercase">
                    Still in Development · Will Be Done Soon
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold text-ink sm:text-[19px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.summary}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-[13px] text-muted">
          <span>Need immediate GST rates or 5 Ltr bulk supply?</span>
          <a
            href={`tel:${BRAND_CONFIG.phoneE164}`}
            className="font-semibold text-navy underline-offset-4 hover:text-copper hover:underline"
          >
            Call {BRAND_CONFIG.phoneDisplay}
          </a>
          <span aria-hidden="true">·</span>
          <Link
            href="/contact"
            className="font-semibold text-navy underline-offset-4 hover:text-copper hover:underline"
          >
            Contact Kanpur Plant →
          </Link>
        </div>
      </div>
    </section>
  );
}
