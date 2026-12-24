'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { Reveal } from '@/components/motion/Reveal';
import { useDisplayCurrency } from '@/components/store/DisplayCurrencyContext';
import { useCartStore } from '@/features/cart/store';
import {
  FLAGSHIP_PRODUCTS,
  makeCartVariantId,
  type FlagshipProductCard,
} from '@/features/catalog/showcase';

const FILTER_DEFS = [
  { key: 'all', label: 'All Featured' },
  { key: 'pvd', label: 'PVD Finishes' },
  { key: 'metallic', label: 'Metallic Twin' },
  { key: 'clear', label: 'Clear Lock' },
  { key: 'glossic', label: 'Glossic Care' },
] as const;

export function FlagshipProductCardView({ product }: { readonly product: FlagshipProductCard }) {
  const { formatPaise } = useDisplayCurrency();
  const addLine = useCartStore((s) => s.addLine);
  const [selectedSize, setSelectedSize] = useState(product.defaultSizeLabel);
  const [added, setAdded] = useState(false);

  const activeOption = product.sizes.find((s) => s.label === selectedSize) ?? product.sizes[0]!;

  function handleAdd() {
    addLine(makeCartVariantId(product.id, activeOption.label), 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="card-lux group flex flex-col border border-line bg-white hover:border-ink/25">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-[#EFECE6] sm:aspect-square">
        <span className="absolute top-3 left-3 z-[2] bg-ink px-2 py-1 text-[10px] font-semibold tracking-[0.06em] text-white uppercase">
          {product.badge}
        </span>
        <span className="absolute right-3 bottom-2.5 z-[2] border border-[#D4D0C7] bg-white/95 px-1.5 py-0.5 text-[9.5px] font-medium text-ink tabular-nums">
          {product.sku}
        </span>
        <StoreImage
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.045] sm:object-cover sm:p-0"
        />
      </div>

      <div className="flex-1 px-4 pt-3.5 pb-3 sm:px-4.5 sm:pt-4 sm:pb-3.5">
        <p className="text-[10.5px] font-semibold tracking-[0.08em] text-navy uppercase">
          {product.categoryLabel}
        </p>
        <h3 className="mt-1 font-display text-[16px] font-semibold text-ink">{product.title}</h3>
        <p className="mt-0.5 text-[12px] text-muted">{product.useLine}</p>

        {product.singleLine ? (
          <p className="mt-3 text-[11.5px] font-medium text-muted tabular-nums">
            {product.singleLine}
          </p>
        ) : (
          <div
            className="mt-3 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${product.sizes.length}, minmax(0, 1fr))` }}
          >
            {product.sizes.map((sz) => {
              const on = sz.label === activeOption.label;
              return (
                <button
                  key={sz.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedSize(sz.label)}
                  className={`min-h-[42px] cursor-pointer border px-1 py-1.5 text-center text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:min-h-[34px] lg:text-[10.5px] ${
                    on
                      ? 'border-ink bg-ink font-semibold text-white'
                      : 'border-[#D4D0C7] bg-white font-medium text-muted hover:border-ink'
                  }`}
                >
                  {sz.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line bg-surface px-4 py-2.5 text-ink sm:px-4.5 sm:py-3">
        <div className="min-w-0">
          <strong className="block text-[16px] leading-tight font-semibold tabular-nums sm:text-[15.5px]">
            {formatPaise(activeOption.pricePaise)}
          </strong>
          <span className="block truncate text-[10px] text-muted">{activeOption.note}</span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`btn-primary-lux min-h-[40px] min-w-[108px] shrink-0 cursor-pointer rounded-[2px] px-4 py-2 text-[11px] font-semibold tracking-[0.05em] whitespace-nowrap uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:min-h-[36px] lg:px-3.5 ${
            added ? 'is-added' : ''
          }`}
        >
          <span className="relative z-10 inline-flex items-center justify-center">
            {added ? (
              <span key="ok" className="qty-pop">
                Added
              </span>
            ) : (
              <span>Add to Bag</span>
            )}
          </span>
        </button>
      </div>
    </article>
  );
}

export function FlagshipProductsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const visible =
    activeFilter === 'all'
      ? FLAGSHIP_PRODUCTS
      : FLAGSHIP_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="products"
      className="scroll-mt-[104px] bg-white py-12 lg:scroll-mt-[126px] lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <Reveal className="mb-6 text-center sm:mb-10">
          <h2 className="font-display text-[28px] font-light tracking-[-0.025em] text-ink sm:text-[34px]">
            Shop <strong className="font-bold">Flagship Formulations</strong>
          </h2>
          <p className="mt-1.5 text-[13.5px] text-muted text-balance sm:mt-2 sm:text-[14px]">
            Select pack size right on each card across PVD, Metallic, Clear Lock, and Glossic Care.
          </p>
        </Reveal>

        {/* Single-row horizontal scroll on mobile (no awkward 2+2+1 wrap!) */}
        <div className="no-scrollbar -mx-4 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible sm:px-0">
          {FILTER_DEFS.map((tab) => {
            const count =
              tab.key === 'all'
                ? FLAGSHIP_PRODUCTS.length
                : FLAGSHIP_PRODUCTS.filter((p) => p.category === tab.key).length;
            const on = tab.key === activeFilter;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveFilter(tab.key)}
                className={`min-h-[40px] shrink-0 cursor-pointer border px-3.5 py-2 text-[11.5px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:px-4 tabular-nums ${
                  on
                    ? 'border-navy bg-navy font-semibold text-white'
                    : 'border-[#D4D0C7] bg-white font-medium text-ink hover:border-ink'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {visible.map((product, idx) => (
            <Reveal key={product.id} delayMs={(idx % 3) * 40} className="h-full">
              <FlagshipProductCardView product={product} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-9">
          <Link
            href="/collections/all"
            className="btn-lux btn-lux-light inline-flex h-11 items-center border-[1.5px] border-navy px-7 text-[12px] font-semibold tracking-[0.06em] text-navy uppercase hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            View All Finish Ranges →
          </Link>
        </div>
      </div>
    </section>
  );
}
