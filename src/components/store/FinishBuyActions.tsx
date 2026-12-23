'use client';

import type { RefObject } from 'react';
import Link from 'next/link';
import { COMMERCE_CONFIG } from '@/config/commerce';
import type { FinishPackId, FinishPackOption } from '@/features/catalog/showcase';

interface FinishBuyActionsProps {
  readonly packOptions: readonly FinishPackOption[];
  readonly activePack: FinishPackOption;
  readonly quantity: number;
  readonly lineTotalPaise: number | null;
  readonly formattedLineTotal: string | null;
  readonly isJustAdded: boolean;
  readonly waHref: string;
  readonly bagCount: number;
  readonly ctaBlockRef: RefObject<HTMLDivElement | null>;
  readonly onSelectPack: (packId: FinishPackId) => void;
  readonly onChangeQuantity: (next: number) => void;
  readonly onAddToBag: () => void;
}

export function FinishBuyActions({
  packOptions,
  activePack,
  quantity,
  lineTotalPaise,
  formattedLineTotal,
  isJustAdded,
  waHref,
  bagCount,
  ctaBlockRef,
  onSelectPack,
  onChangeQuantity,
  onAddToBag,
}: FinishBuyActionsProps) {
  return (
    <>
      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold tracking-[0.08em] text-muted uppercase">Pack Size</span>
          <span className="text-[11px] text-muted sm:hidden">{activePack.note}</span>
        </div>
        <div role="radiogroup" aria-label="Pack size" className="mt-2 grid grid-cols-3 gap-2.5">
          {packOptions.map((pack) => {
            const on = pack.id === activePack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onSelectPack(pack.id)}
                className={`h-11 cursor-pointer rounded-[3px] border px-3 text-xs font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-10 ${
                  on
                    ? 'border-ink bg-white text-ink ring-1 ring-ink'
                    : 'border-[#D5D1C8] bg-white text-ink/80 hover:border-ink hover:bg-surface/60 hover:text-ink'
                }`}
              >
                {pack.label}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={ctaBlockRef} className="mt-4">
        <div className="flex items-stretch gap-2.5">
          <div
            aria-label="Quantity"
            className="inline-flex h-12 shrink-0 items-center overflow-hidden rounded-[3px] border border-line bg-white"
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= COMMERCE_CONFIG.minCartQty}
              onClick={() => onChangeQuantity(Math.max(COMMERCE_CONFIG.minCartQty, quantity - 1))}
              className="h-full w-10 cursor-pointer text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper active:bg-line/50 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink"
            >
              −
            </button>
            <span className="w-8 text-center text-xs font-bold text-ink tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= COMMERCE_CONFIG.maxCartQty}
              onClick={() => onChangeQuantity(Math.min(COMMERCE_CONFIG.maxCartQty, quantity + 1))}
              className="h-full w-10 cursor-pointer text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper active:bg-line/50 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-ink"
            >
              +
            </button>
          </div>

          {lineTotalPaise !== null && formattedLineTotal ? (
            <button
              type="button"
              onClick={onAddToBag}
              className={`flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[3px] px-6 text-xs font-bold tracking-[0.08em] text-white uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isJustAdded
                  ? 'bg-[#185637] shadow-[0_6px_16px_rgba(24,86,55,0.28)] transition-all duration-200'
                  : 'btn-primary-lux'
              }`}
            >
              {isJustAdded
                ? 'Added to Bag ✓'
                : quantity > 1
                  ? `Add to Bag · ${formattedLineTotal}`
                  : 'Add to Bag'}
            </button>
          ) : (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-lux flex h-12 flex-1 items-center justify-center rounded-[3px] px-6 text-xs font-bold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Get Rate on WhatsApp →
            </a>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          {lineTotalPaise !== null ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-2 inline-flex min-h-[38px] items-center gap-1 rounded-[2px] px-2 py-1.5 font-medium text-[#185637] transition-colors duration-150 hover:bg-[#F2FAF5]"
            >
              <span>Order on WhatsApp</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          ) : (
            <Link
              href="/contact#bulk"
              className="group -mx-2 inline-flex min-h-[38px] items-center gap-1 rounded-[2px] px-2 py-1.5 font-medium text-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
            >
              <span>Request GST Quote</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          )}

          {bagCount > 0 && (
            <Link
              href="/cart"
              className="group -mx-2 inline-flex min-h-[38px] items-center gap-1 rounded-[2px] px-2 py-1.5 font-semibold text-ink transition-colors duration-150 hover:bg-surface hover:text-copper tabular-nums"
            >
              <span>View Bag ({bagCount})</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
