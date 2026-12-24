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
  const isBulkSelected = activePack.id === '5ltr';

  return (
    <>
      <div className="mt-2.5 sm:mt-3.5">
        <div className="text-xs">
          <span className="text-[11px] font-medium tracking-[0.09em] text-muted uppercase">
            Pack Size
          </span>
        </div>
        <div
          role="radiogroup"
          aria-label="Pack size"
          className="mt-1.5 grid grid-cols-3 gap-2 sm:mt-2 sm:gap-2.5"
        >
          {packOptions.map((pack) => {
            const on = pack.id === activePack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onSelectPack(pack.id)}
                className={`h-11 cursor-pointer rounded-[3px] border px-3 text-[12.5px] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-10.5 sm:text-xs ${
                  on
                    ? 'border-ink bg-white font-semibold text-ink ring-1 ring-ink'
                    : 'border-[#D5D1C8] bg-white font-medium text-ink/85 hover:border-ink hover:bg-surface/60 hover:text-ink'
                }`}
              >
                {pack.label}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={ctaBlockRef} className="mt-3">
        <div className="flex items-stretch gap-2.5">
          {/* Machined hairline-divided quantity dial */}
          <div
            aria-label="Quantity"
            className="inline-flex h-12 shrink-0 items-stretch overflow-hidden rounded-[3px] border border-[#D8D3C9] bg-surface/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] divide-x divide-[#E3DED5]"
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= COMMERCE_CONFIG.minCartQty}
              onClick={() => onChangeQuantity(Math.max(COMMERCE_CONFIG.minCartQty, quantity - 1))}
              className="group flex h-full w-11 cursor-pointer items-center justify-center text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-white hover:text-copper active:bg-[#EFECE5] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <span className="transition-transform duration-150 group-active:scale-90">−</span>
            </button>
            <span className="flex w-9 items-center justify-center overflow-hidden bg-white text-[13px] font-semibold text-ink tabular-nums">
              <span key={quantity} className="qty-pop">
                {quantity}
              </span>
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= COMMERCE_CONFIG.maxCartQty}
              onClick={() => onChangeQuantity(Math.min(COMMERCE_CONFIG.maxCartQty, quantity + 1))}
              className="group flex h-full w-11 cursor-pointer items-center justify-center text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-white hover:text-copper active:bg-[#EFECE5] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
            >
              <span className="transition-transform duration-150 group-active:scale-90">+</span>
            </button>
          </div>

          {lineTotalPaise !== null && formattedLineTotal ? (
            <button
              type="button"
              onClick={onAddToBag}
              className={`btn-primary-lux flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[3px] px-6 text-[11.5px] font-bold tracking-[0.11em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                isJustAdded ? 'is-added' : ''
              }`}
            >
              <span className="relative z-10 inline-flex items-center">
                {isJustAdded ? (
                  <span key="ok" className="qty-pop">
                    Added to Bag
                  </span>
                ) : quantity > 1 ? (
                  <span>Add to Bag · {formattedLineTotal}</span>
                ) : (
                  <span>Add to Bag</span>
                )}
              </span>
            </button>
          ) : (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-lux flex h-12 flex-1 items-center justify-center rounded-[3px] px-6 text-[11.5px] font-bold tracking-[0.11em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="relative z-10">
                {isBulkSelected ? 'Request 5 Ltr Rate →' : 'Get Rate on WhatsApp →'}
              </span>
            </a>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          {lineTotalPaise !== null ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-2 inline-flex min-h-[40px] items-center gap-1 rounded-[2px] px-2 py-1 font-medium text-[#185637] transition-colors duration-150 hover:bg-[#F2FAF5]"
            >
              <span>{isBulkSelected ? 'Request 5 Ltr Bulk Rate' : 'Order on WhatsApp'}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          ) : (
            <Link
              href="/contact#bulk"
              className="group -mx-2 inline-flex min-h-[40px] items-center gap-1 rounded-[2px] px-2 py-1 font-medium text-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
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
              className="group -mx-2 hidden min-h-[40px] items-center gap-1 rounded-[2px] px-2 py-1 font-medium text-ink transition-colors duration-150 hover:bg-surface hover:text-copper tabular-nums sm:inline-flex"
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
