'use client';

import { useState } from 'react';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';

interface CartCouponBoxProps {
  readonly subtotalPaise: number;
  readonly onDiscountApplied: (code: string | null, discountPaise: number) => void;
}

export function CartCouponBox({ subtotalPaise, onDiscountApplied }: CartCouponBoxProps) {
  const { formatPaise } = useDisplayCurrency();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [applied, setApplied] = useState<{ code: string; discountPaise: number } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (cleaned.length < 2) return;
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: cleaned, subtotalPaise }),
      });
      if (!res.ok) {
        setStatusMsg(
          'Online coupon validation activates with live checkout keys. Share trade codes directly on WhatsApp below.',
        );
        return;
      }
      const data = (await res.json()) as {
        valid?: boolean;
        discountPaise?: number;
        message?: string;
      };
      if (!data.valid || !data.discountPaise) {
        setApplied(null);
        onDiscountApplied(null, 0);
        setStatusMsg(data.message ?? 'Coupon is not eligible for this order.');
        return;
      }
      setApplied({ code: cleaned, discountPaise: data.discountPaise });
      onDiscountApplied(cleaned, data.discountPaise);
      setStatusMsg(`${cleaned} applied (−${formatPaise(data.discountPaise)})`);
    } catch {
      setStatusMsg('Could not validate coupon right now.');
    } finally {
      setLoading(false);
    }
  }

  function handleRemove() {
    setApplied(null);
    setCode('');
    setStatusMsg(null);
    onDiscountApplied(null, 0);
  }

  if (!open && !applied) {
    return (
      <div className="mt-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer text-xs font-medium text-ink underline-offset-4 hover:text-copper hover:underline"
        >
          + Have a trade or promo code?
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3 border-t border-line pt-3">
      {applied ? (
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#1F5136] tabular-nums">
            Promo {applied.code}: −{formatPaise(applied.discountPaise)}
          </span>
          <button
            type="button"
            onClick={handleRemove}
            className="cursor-pointer text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            Remove
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <label htmlFor="cart-coupon-input" className="sr-only">
            Promo code
          </label>
          <input
            id="cart-coupon-input"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="PROMO CODE"
            className="h-9 min-w-0 flex-1 border border-line bg-white px-2.5 text-xs text-ink uppercase focus-visible:outline-2 focus-visible:outline-ink"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-9 cursor-pointer border border-ink bg-white px-3.5 text-[11px] font-semibold tracking-[0.06em] text-ink uppercase hover:bg-navy-deep hover:text-white disabled:opacity-60"
          >
            {loading ? '...' : 'Apply'}
          </button>
        </form>
      )}
      {statusMsg && <p className="mt-1.5 text-[11px] leading-snug text-muted">{statusMsg}</p>}
    </div>
  );
}
