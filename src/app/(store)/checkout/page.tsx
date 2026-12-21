export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-ink">Checkout</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Protected by dynamic nonce CSP and Cloudflare Turnstile. Razorpay{' '}
        <code className="text-ink">checkout.js</code> loads strictly on this route when payment
        begins — never globally in the root layout. Live checkout settles exclusively in{' '}
        <strong className="text-ink">INR</strong> with webhook-first signature verification.
      </p>
      <div className="mt-8 border border-line bg-surface p-6 text-sm text-muted">
        Awaiting live Razorpay KYC keys, Turnstile keys, and confirmed courier shipping slabs in{' '}
        <code className="text-ink">src/config/commerce.ts</code> before enabling live payment
        submission.
      </div>
    </div>
  );
}
