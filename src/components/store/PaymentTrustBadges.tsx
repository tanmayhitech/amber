/**
 * Compact vector payment method plaques for finish pages and footer credibility strips.
 * Global card rails lead first (Visa, Mastercard), followed by Razorpay & Indian domestic rails.
 * Online checkout settles in INR; export B2B wire invoices are handled via the Kanpur trade desk.
 */
export function PaymentTrustBadges({
  variant = 'light',
  className = '',
}: {
  readonly variant?: 'light' | 'dark';
  readonly className?: string;
}) {
  const plaqueClass =
    variant === 'dark'
      ? 'inline-flex h-7 w-full items-center justify-center rounded-[3px] border border-white/15 bg-white/95 px-2.5 shadow-2xs sm:w-auto'
      : 'inline-flex h-7 w-full items-center justify-center rounded-[3px] border border-line bg-white px-2.5 sm:w-auto';

  return (
    <ul
      aria-label="Accepted payment methods via Razorpay"
      className={`grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2 ${className}`}
    >
      {/* Visa */}
      <li className={plaqueClass} title="Visa (Domestic & International Cards)">
        <svg viewBox="0 0 44 18" className="h-3.5 w-auto" role="img" aria-label="Visa" fill="none">
          <path d="M3 4.5H7.2L6.2 7.1H3.6L3 4.5Z" fill="#F7B600" />
          <text
            x="4.5"
            y="13.8"
            fill="#1A1F71"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="13.5"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-0.04em"
          >
            VISA
          </text>
        </svg>
      </li>

      {/* Mastercard */}
      <li className={plaqueClass} title="Mastercard (Domestic & International Cards)">
        <svg
          viewBox="0 0 32 18"
          className="h-4 w-auto"
          role="img"
          aria-label="Mastercard"
          fill="none"
        >
          <circle cx="11.5" cy="9" r="6.5" fill="#EB001B" />
          <circle cx="20.5" cy="9" r="6.5" fill="#F79E1B" />
          <path d="M16 4.03A6.5 6.5 0 0 1 16 13.97A6.5 6.5 0 0 1 16 4.03Z" fill="#FF5F00" />
        </svg>
      </li>

      {/* Razorpay */}
      <li className={plaqueClass} title="Razorpay Secure Checkout">
        <svg
          viewBox="0 0 84 18"
          className="h-3.5 w-auto"
          role="img"
          aria-label="Razorpay"
          fill="none"
        >
          <path d="M9.6 1.5L7.1 10.6L11.8 7.6L8.4 16.5H5.2L9.6 1.5Z" fill="#3395FF" />
          <path d="M13.6 3.5L9.1 16.5H12.4L16.5 3.5H13.6Z" fill="#072654" />
          <text
            x="19"
            y="13"
            fill="#072654"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="-0.03em"
          >
            Razorpay
          </text>
        </svg>
      </li>

      {/* UPI */}
      <li className={plaqueClass} title="UPI — India (GPay, PhonePe, Paytm, BHIM)">
        <svg viewBox="0 0 46 18" className="h-3.5 w-auto" role="img" aria-label="UPI" fill="none">
          <text
            x="2"
            y="13.5"
            fill="#2B2A29"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-0.02em"
          >
            UPI
          </text>
          <path d="M31 3.5L36.5 9L31 14.5H34.2L39.7 9L34.2 3.5H31Z" fill="#E97627" />
          <path d="M35.5 3.5L41 9L35.5 14.5H38.7L44.2 9L38.7 3.5H35.5Z" fill="#097939" />
        </svg>
      </li>

      {/* RuPay */}
      <li className={plaqueClass} title="RuPay Cards — India">
        <svg viewBox="0 0 56 18" className="h-3.5 w-auto" role="img" aria-label="RuPay" fill="none">
          <text
            x="1.5"
            y="13"
            fill="#1C3D8C"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="-0.02em"
          >
            RuPay
          </text>
          <path d="M42.5 4.2L47 9L42.5 13.8H45.4L49.9 9L45.4 4.2H42.5Z" fill="#E97627" />
          <path d="M46.5 4.2L51 9L46.5 13.8H49.4L53.9 9L49.4 4.2H46.5Z" fill="#097939" />
        </svg>
      </li>

      {/* NetBanking */}
      <li className={plaqueClass} title="NetBanking — Major Indian Banks">
        <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[-0.01em] whitespace-nowrap text-[#1E293B]">
          <svg viewBox="0 0 14 14" className="h-3 w-3 shrink-0" aria-hidden="true" fill="none">
            <path
              d="M1.5 5.2L7 2L12.5 5.2H1.5ZM3 6.5V10.5M7 6.5V10.5M11 6.5V10.5M1.5 12H12.5"
              stroke="#1E293B"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          NetBanking
        </span>
      </li>
    </ul>
  );
}
