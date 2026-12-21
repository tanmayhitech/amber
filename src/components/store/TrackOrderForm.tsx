'use client';

import { useState } from 'react';

export function TrackOrderForm() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, email }),
      });
      const json = (await res.json()) as {
        order?: { order_number: string; status: string };
        error?: { message?: string };
      };
      if (!res.ok || !json.order) {
        setError(json.error?.message ?? 'We could not find an order matching those details.');
        return;
      }
      setResult(`Order ${json.order.order_number} status: ${json.order.status.toUpperCase()}`);
    } catch {
      setError('Network error. Please retry.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-md space-y-4">
      <div>
        <label htmlFor="track-order-no" className="block text-xs font-semibold text-ink uppercase">
          Order Number
        </label>
        <input
          id="track-order-no"
          required
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="GI-261222-XXXXXX"
          className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        />
      </div>
      <div>
        <label htmlFor="track-email" className="block text-xs font-semibold text-ink uppercase">
          Order Email
        </label>
        <input
          id="track-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="mt-1.5 h-11 w-full border border-line px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="h-11 w-full bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper disabled:opacity-60"
      >
        {loading ? 'Checking...' : 'Track Order'}
      </button>
      {error && (
        <p role="alert" className="text-sm text-copper">
          {error}
        </p>
      )}
      {result && (
        <p role="status" className="border border-line bg-surface p-3 text-sm font-medium text-ink">
          {result}
        </p>
      )}
    </form>
  );
}
