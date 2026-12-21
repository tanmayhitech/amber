'use client';

import { useState } from 'react';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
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
    <article className="flex flex-col border border-line bg-white">
      <div className="relative aspect-square overflow-hidden border-b border-[#ECEFF4] bg-[#E8ECEF]">
        <span className="absolute top-3 left-3 z-[2] bg-ink px-2 py-1 text-[10px] font-semibold tracking-[0.06em] text-white uppercase">
          {product.badge}
        </span>
        <span className="absolute right-3 bottom-2.5 z-[2] border border-[#CFD8E2] bg-white/95 px-1.5 py-0.5 text-[9.5px] font-medium text-ink tabular-nums">
          {product.sku}
        </span>
        <StoreImage
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex-1 px-4.5 pt-4 pb-3.5">
        <p className="text-[10.5px] font-semibold tracking-[0.08em] text-navy uppercase">
          {product.categoryLabel}
        </p>
        <h3 className="mt-1 font-display text-[16px] font-semibold text-ink">{product.title}</h3>
        <p className="mt-0.5 text-[12px] text-muted">{product.useLine}</p>

        {product.singleLine ? (
          <p className="mt-3 border border-line bg-[#F6F8FB] px-2.5 py-1.5 text-[10.5px] text-ink tabular-nums">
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
                  className={`cursor-pointer border px-1 py-1.5 text-center text-[10.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    on
                      ? 'border-ink bg-ink font-semibold text-white'
                      : 'border-[#CFD8E2] bg-white font-medium text-muted hover:border-navy'
                  }`}
                >
                  {sz.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E0EA] bg-[#E8EEF4] px-4.5 py-3 text-[#132436]">
        <div>
          <strong className="block text-[15.5px] leading-tight font-semibold tabular-nums">
            {formatPaise(activeOption.pricePaise)}
          </strong>
          <span className="text-[10px] text-[#445A70]">{activeOption.note}</span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="cursor-pointer bg-[#132436] px-3.5 py-2 text-[11px] font-semibold tracking-[0.05em] text-white uppercase transition-colors hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          {added ? 'Added ✓' : 'Add to Bag'}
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
    <section id="products" className="bg-white py-[72px]">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-[34px] font-light tracking-[-0.025em] text-ink">
            Shop <strong className="font-bold">Flagship Formulations</strong>
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Select pack size right on each card across PVD, Metallic, Clear Lock, and Glossic Care.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2.5">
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
                className={`cursor-pointer border px-4 py-2 text-[11.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy tabular-nums ${
                  on
                    ? 'border-navy bg-navy font-semibold text-white'
                    : 'border-[#CFD8E2] bg-white font-medium text-ink hover:border-navy'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <FlagshipProductCardView key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/collections/all"
            className="inline-flex h-11 items-center border-[1.5px] border-navy px-7 text-[12px] font-semibold tracking-[0.06em] text-navy uppercase transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            View All Finish Ranges →
          </Link>
        </div>
      </div>
    </section>
  );
}
