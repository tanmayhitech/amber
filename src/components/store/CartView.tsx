'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { CartCouponBox } from '@/components/store/CartCouponBox';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { BRAND_CONFIG } from '@/config/brand';
import { useCartStore } from '@/features/cart/store';
import { resolveCartLineDisplay } from '@/features/catalog/showcase';

const noopSubscribe = () => () => undefined;

export function CartView() {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeLine = useCartStore((s) => s.removeLine);
  const clear = useCartStore((s) => s.clear);
  const { formatPaise } = useDisplayCurrency();
  const [couponDiscountPaise, setCouponDiscountPaise] = useState(0);
  const [couponCode, setCouponCode] = useState<string | null>(null);

  if (!mounted) {
    return (
      <div className="mt-8 border border-line bg-surface p-8 text-sm text-muted">
        Loading your bag...
      </div>
    );
  }

  const resolved = lines
    .map((line) => ({ line, detail: resolveCartLineDisplay(line.variantId) }))
    .filter(
      (entry): entry is { line: typeof entry.line; detail: NonNullable<typeof entry.detail> } =>
        Boolean(entry.detail),
    );

  if (resolved.length === 0) {
    return (
      <div className="mt-8 border border-line bg-surface p-10 text-center">
        <h2 className="font-display text-xl font-bold text-ink">Your bag is currently empty</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Explore our Steel Coat™ PVD coatings, metallic twin packs, Clear Lock topcoats, and
          Glossic™ surface care to add pack sizes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/#products"
            className="inline-flex h-11 items-center bg-navy-deep px-6 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper"
          >
            Browse Formulations →
          </Link>
          <Link
            href="/collections/all"
            className="inline-flex h-11 items-center border border-line bg-white px-6 text-xs font-semibold tracking-[0.08em] text-ink uppercase hover:border-navy"
          >
            View All Ranges
          </Link>
        </div>
      </div>
    );
  }

  const subtotalPaise = resolved.reduce(
    (sum, item) => sum + item.detail.pricePaise * item.line.quantity,
    0,
  );
  const finalTotalPaise = Math.max(0, subtotalPaise - couponDiscountPaise);
  const waSummary = resolved
    .map(
      (i) =>
        `${i.detail.title} (${i.detail.sku}, ${i.detail.sizeLabel}) x ${i.line.quantity} — ${formatPaise(i.detail.pricePaise * i.line.quantity)}`,
    )
    .join('\n');
  const waPromoLine = couponCode ? `\nPromo Code: ${couponCode}` : '';
  const waHref = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    `Hi ${BRAND_CONFIG.name}, I would like to confirm this order with a GST invoice:\n${waSummary}${waPromoLine}\nSubtotal: ${formatPaise(finalTotalPaise)}`,
  )}`;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
      <div className="divide-y divide-line border border-line bg-white">
        {resolved.map(({ line, detail }) => (
          <div
            key={line.variantId}
            className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-line bg-[#EFECE6]">
              <StoreImage
                src={detail.imageSrc}
                alt={detail.title}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-semibold tracking-[0.08em] text-copper uppercase">
                {detail.sku} · {detail.sizeLabel}
              </p>
              <h2 className="mt-0.5 font-display text-base font-bold text-ink">{detail.title}</h2>
              <p className="mt-0.5 text-xs text-muted">{detail.note}</p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line/70 pt-3 sm:border-t-0 sm:pt-0">
              <div className="inline-flex items-center border border-line">
                <button
                  type="button"
                  aria-label={`Decrease quantity for ${detail.title}`}
                  onClick={() => setQuantity(line.variantId, line.quantity - 1)}
                  className="h-10 w-10 cursor-pointer text-sm font-semibold text-ink hover:bg-surface sm:h-9 sm:w-9"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-semibold tabular-nums">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity for ${detail.title}`}
                  onClick={() => setQuantity(line.variantId, line.quantity + 1)}
                  className="h-10 w-10 cursor-pointer text-sm font-semibold text-ink hover:bg-surface sm:h-9 sm:w-9"
                >
                  +
                </button>
              </div>

              <div className="min-w-[82px] text-right">
                <p className="text-sm font-bold text-navy tabular-nums">
                  {formatPaise(detail.pricePaise * line.quantity)}
                </p>
                <button
                  type="button"
                  onClick={() => removeLine(line.variantId)}
                  className="mt-0.5 cursor-pointer text-[11px] font-medium text-muted underline-offset-2 hover:text-copper hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit border border-line bg-surface p-6">
        <h2 className="font-display text-lg font-bold text-ink">Order Summary</h2>
        <div className="mt-4 space-y-2 border-b border-line pb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Items subtotal</span>
            <span className="font-semibold text-ink tabular-nums">
              {formatPaise(subtotalPaise)}
            </span>
          </div>
          {couponDiscountPaise > 0 && couponCode && (
            <div className="flex justify-between text-xs text-[#1F5136]">
              <span>Promo ({couponCode})</span>
              <span className="font-semibold tabular-nums">
                −{formatPaise(couponDiscountPaise)}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted">Shipping</span>
            <span className="text-xs text-muted">Calculated at confirmation</span>
          </div>
        </div>
        <CartCouponBox
          subtotalPaise={subtotalPaise}
          onDiscountApplied={(codeVal, disc) => {
            setCouponCode(codeVal);
            setCouponDiscountPaise(disc);
          }}
        />
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-sm font-semibold text-ink">Estimated Total</span>
          <strong className="font-display text-2xl font-bold text-navy tabular-nums">
            {formatPaise(finalTotalPaise)}
          </strong>
        </div>
        <p className="mt-1 text-[11px] text-muted">
          GST-inclusive factory pricing. Final checkout and tax invoices settle in INR.
        </p>

        <div className="mt-6 space-y-2.5">
          <Link
            href="/checkout"
            className="btn-primary-lux flex h-11 w-full items-center justify-center rounded-[3px] text-xs font-semibold tracking-[0.08em] uppercase"
          >
            Proceed to Checkout →
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lux flex h-11 w-full items-center justify-center rounded-[3px] border border-[#C6DFD0] bg-[#F4FAF6] text-xs font-semibold tracking-[0.05em] text-[#154A2E] uppercase hover:border-[#185637] hover:bg-[#185637] hover:text-white"
          >
            Order via WhatsApp Trade Desk
          </a>
          <button
            type="button"
            onClick={clear}
            className="w-full cursor-pointer py-1.5 text-xs font-medium text-muted hover:text-copper"
          >
            Clear bag
          </button>
        </div>
      </aside>
    </div>
  );
}
