/**
 * Single-source crisp vector brand lockup for Gatimaan Industries.
 * Preserves the heritage split-bar GI monogram in razor-sharp SVG geometry
 * with mathematically flush GATIMAAN / INDUSTRIES stacked typography (both #0D0F12
 * on light header, pure white on Prussian Navy footer).
 */
export function BrandLogo({ variant = 'dark' }: { readonly variant?: 'dark' | 'light' }) {
  const isLight = variant === 'light';
  const primary = isLight ? '#FFFFFF' : '#0D0F12';
  const accent = isLight ? '#E6A578' : '#B55127';
  const divider = isLight ? 'rgba(255,255,255,0.28)' : '#CBD4DF';

  return (
    <span className="inline-flex shrink-0 items-center gap-3.5 select-none">
      {/* Crisp vector split-bar GI monogram (zero raster blur at any DPI) */}
      <svg
        width="44"
        height="34"
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block shrink-0"
      >
        {/* Architectural G — upper & lower arcs with precision split channel */}
        <path
          d="M46.5 19.5C43.2 14.3 36.8 11 29.4 11C16.9 11 7.5 19.6 7.5 31.2H17.2C17.2 24.1 22.3 19.2 29.6 19.2C35.1 19.2 39.2 21.8 41.4 26L46.5 19.5Z"
          fill={primary}
        />
        <path
          d="M7.5 36.8C7.5 48.6 16.9 57 29.8 57C37.9 57 44.3 54.1 48.4 48.6V36.8H29.8V43.4H39.1V45.9C37 48.1 33.8 49.1 29.9 49.1C22.4 49.1 17.2 44.1 17.2 36.8H7.5Z"
          fill={primary}
        />
        {/* Architectural I — crisp serif caps with matching split channel */}
        <path d="M56.5 11H80.5V17.4H73.2V31.2H63.8V17.4H56.5V11Z" fill={primary} />
        <path d="M63.8 36.8H73.2V50.6H80.5V57H56.5V50.6H63.8V36.8Z" fill={primary} />
        {/* Hairline precision copper coating datum through the split channel */}
        <rect x="7.5" y="33.1" width="73" height="1.8" fill={accent} />
      </svg>

      <span className="h-7 w-px shrink-0" style={{ backgroundColor: divider }} aria-hidden="true" />

      <span className="inline-flex flex-col justify-center leading-none">
        <strong
          className="block font-display text-[17px] font-bold tracking-[0.09em] uppercase"
          style={{ color: primary, marginRight: '-0.09em' }}
        >
          Gatimaan
        </strong>
        <span
          className="mt-[5px] block font-display text-[9px] font-semibold tracking-[0.315em] uppercase"
          style={{ color: primary, marginRight: '-0.315em' }}
        >
          Industries
        </span>
      </span>
    </span>
  );
}
