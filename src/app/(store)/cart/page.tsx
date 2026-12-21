import { CartView } from '@/components/store/CartView';

export const dynamic = 'force-dynamic';

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-12 sm:px-8 lg:py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Shopping Bag
      </h1>
      <p className="mt-2 text-sm text-muted">
        Review your selected packs before confirming your order with GST billing.
      </p>
      <CartView />
    </div>
  );
}
