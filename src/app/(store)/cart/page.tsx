import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-ink">Shopping Bag</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Bag stores only variant IDs and quantities in the browser. Authoritative prices, GST splits,
        stock checks, and coupon validation execute strictly inside PostgreSQL{' '}
        <code className="text-ink">create_order_atomic</code> on checkout.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/collections/all"
          className="inline-flex h-11 items-center border border-line px-5 text-xs font-semibold tracking-[0.08em] text-ink uppercase hover:border-navy"
        >
          Browse Finishes
        </Link>
        <Link
          href="/checkout"
          className="inline-flex h-11 items-center bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper"
        >
          Proceed to Checkout →
        </Link>
      </div>
    </div>
  );
}
