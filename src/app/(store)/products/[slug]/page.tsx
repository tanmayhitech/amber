import { notFound } from 'next/navigation';
import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { AddToBagButton } from '@/components/store/AddToBagButton';
import { fetchPublicProductBySlug } from '@/features/catalog/queries';
import { formatInrFromPaise } from '@/lib/format/money';

export const revalidate = 300;

export default async function ProductPage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchPublicProductBySlug(slug);
  if (!data) {
    notFound();
  }

  const { product, variants, images } = data;
  const firstVariant = variants[0];
  const heroImage = images.find((i) => i.is_primary) ?? images[0];

  return (
    <div className="mx-auto max-w-[1260px] px-5 py-12 sm:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <Link href="/" className="hover:text-navy">
          Home
        </Link>{' '}
        /{' '}
        <Link href={`/collections/${product.category_slug}`} className="hover:text-navy">
          {product.category_slug}
        </Link>{' '}
        / <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square bg-[#EEF0F3]">
          {heroImage && (
            <StoreImage
              src={heroImage.storage_path}
              alt={heroImage.alt_text}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold tracking-[0.1em] text-copper uppercase">
            {product.finish_family ?? 'Steel Coat™'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {product.name}
          </h1>
          {firstVariant && (
            <p className="mt-4 font-display text-2xl font-bold text-navy tabular-nums">
              {formatInrFromPaise(firstVariant.price_paise)}
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {product.description ?? product.short_description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-4 text-xs">
            <div>
              <dt className="text-muted">Dispatch Lead Time</dt>
              <dd className="mt-1 font-semibold text-ink tabular-nums">
                {product.lead_time_days} business days
              </dd>
            </div>
            <div>
              <dt className="text-muted">Courier Handling</dt>
              <dd className="mt-1 font-semibold text-ink">
                {product.is_surface_only_liquid ? 'Surface-only liquid' : 'Standard parcel'}
              </dd>
            </div>
          </dl>

          {firstVariant && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold text-ink">
                Selected Variant: {firstVariant.title} ({firstVariant.sku})
              </p>
              <AddToBagButton
                variantId={firstVariant.id}
                disabled={firstVariant.available_qty <= 0}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
