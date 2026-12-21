import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';

export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[900px] px-5 py-14 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-ink">Checkout</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Online payment checkout settles exclusively in <strong className="text-ink">INR</strong>{' '}
        with GST tax invoicing and pan-India dispatch from Kanpur Nagar.
      </p>
      <div className="mt-8 border border-line bg-surface p-6 text-sm text-ink">
        <p className="font-semibold">Online card &amp; UPI payment is opening soon.</p>
        <p className="mt-2 text-muted">
          To place an immediate retail or 5 Ltr bulk GST order today, confirm your bag directly with
          our Kanpur trade desk on WhatsApp or phone ({BRAND_CONFIG.phoneDisplay}).
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/cart"
            className="inline-flex h-10 items-center border border-navy bg-white px-5 text-xs font-semibold tracking-[0.08em] text-navy uppercase hover:bg-navy hover:text-white"
          >
            ← Back to Bag
          </Link>
          <a
            href={`https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(`Hi ${BRAND_CONFIG.name}, I would like to place an order with a GST invoice.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper"
          >
            Confirm on WhatsApp →
          </a>
        </div>
      </div>
    </div>
  );
}
