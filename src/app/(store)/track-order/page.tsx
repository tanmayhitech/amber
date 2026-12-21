import { TrackOrderForm } from '@/components/store/TrackOrderForm';

export const dynamic = 'force-dynamic';

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-[1260px] px-5 py-14 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-ink">Track Your Order</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Enter your order number and email address to view live dispatch and invoice status.
      </p>
      <TrackOrderForm />
    </div>
  );
}
