'use client';

import { useState, type ReactNode } from 'react';

interface MobileSectionAccordionProps {
  readonly title: string;
  readonly summary: string;
  readonly defaultOpenMobile?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Progressive disclosure wrapper for product pages:
 * - Mobile (< md): silky CSS grid-row accordion drawer so buyers expand only what they want.
 * - Desktop (md+): always open with zero extra chrome or borders.
 */
export function MobileSectionAccordion({
  title,
  summary,
  defaultOpenMobile = false,
  className = '',
  children,
}: MobileSectionAccordionProps) {
  const [openMobile, setOpenMobile] = useState(defaultOpenMobile);

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={openMobile}
        onClick={() => setOpenMobile((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-line bg-white px-4 py-4.5 text-left transition-colors active:bg-surface/60 md:hidden"
      >
        <div className="min-w-0">
          <span className="block font-display text-[14px] font-bold tracking-tight text-ink">
            {title}
          </span>
          <span className="mt-0.5 block truncate text-[11.5px] text-muted">{summary}</span>
        </div>
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[16px] leading-none font-light transition-all duration-300 ${
            openMobile
              ? 'rotate-45 border-ink bg-navy-deep text-white'
              : 'border-line text-ink hover:border-ink'
          }`}
        >
          +
        </span>
      </button>

      {/* Smooth height/opacity glide on mobile; always open with full overflow on md+ */}
      <div data-open={openMobile} className="accordion-panel mobile-accordion-panel">
        <div className="accordion-inner">{children}</div>
      </div>
    </div>
  );
}
