import Link from 'next/link';
import { StoreImage } from '@/components/media/StoreImage';
import { FinishBelowFoldDetails } from '@/components/store/FinishBelowFoldDetails';
import { FinishRangeConfigurator } from '@/components/store/FinishRangeConfigurator';
import { FlagshipProductCardView } from '@/components/store/FlagshipProductsSection';
import { fetchPublicProductsByCategory } from '@/features/catalog/queries';
import {
  COMPANION_CATEGORIES,
  FINISH_FAMILY_CARDS,
  FLAGSHIP_PRODUCTS,
  resolveFinishFamilyBySlug,
} from '@/features/catalog/showcase';
import { formatInrFromPaise } from '@/lib/format/money';

export const revalidate = 300;

export default async function CollectionPage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  const products = await fetchPublicProductsByCategory(slug);
  const allFamilies = [...FINISH_FAMILY_CARDS, ...COMPANION_CATEGORIES];
  const matchedFamily = allFamilies.find((f) => f.slug === slug);
  const heading = slug === 'all' ? 'All Coatings & Surface Care' : (matchedFamily?.title ?? slug);
  const fallbackCards =
    slug === 'all'
      ? FLAGSHIP_PRODUCTS
      : FLAGSHIP_PRODUCTS.filter((p) => p.collectionSlugs.includes(slug));

  const interactiveFamily = products.length === 0 ? resolveFinishFamilyBySlug(slug) : null;

  if (interactiveFamily) {
    const shortCrumbLabels = {
      glossy: 'Mirror Gloss',
      matte: 'PVD Matte',
      antique: 'Antique Series',
    } as const;
    return (
      <>
        <div className="mx-auto max-w-[1260px] px-4 pt-2.5 pb-6 sm:px-8 sm:pt-6 sm:pb-11">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2 text-[11.5px] sm:pb-2.5 sm:text-xs">
            <nav aria-label="Breadcrumb" className="text-muted">
              <Link href="/" className="hover:text-ink">
                Home
              </Link>{' '}
              /{' '}
              <Link href="/#finishes" className="hover:text-ink">
                Finishes
              </Link>{' '}
              / <span className="font-medium text-ink">{shortCrumbLabels[interactiveFamily]}</span>
            </nav>
            <Link
              href="/#finishes"
              className="-my-1.5 hidden min-h-[36px] items-center font-medium tracking-[0.05em] text-muted uppercase underline-offset-4 hover:text-ink hover:underline sm:inline-flex"
            >
              ← All Finishes
            </Link>
          </div>

          <FinishRangeConfigurator family={interactiveFamily} />
        </div>

        <FinishBelowFoldDetails family={interactiveFamily} />
      </>
    );
  }

  return (
    <div className="mx-auto max-w-[1260px] px-4 py-12 sm:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <Link href="/" className="hover:text-navy">
          Home
        </Link>{' '}
        / <span className="text-ink">{heading}</span>
      </nav>

      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Factory-direct Steel Coat™ finishes and Glossic™ care manufactured in Kanpur.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/collections/all"
            className={`border px-3 py-1.5 text-xs font-semibold uppercase ${
              slug === 'all' ? 'border-navy bg-navy text-white' : 'border-line text-ink'
            }`}
          >
            All
          </Link>
          {allFamilies.map((f) => (
            <Link
              key={f.slug}
              href={`/collections/${f.slug}`}
              className={`border px-3 py-1.5 text-xs font-semibold uppercase ${
                slug === f.slug ? 'border-navy bg-navy text-white' : 'border-line text-ink'
              }`}
            >
              {f.title}
            </Link>
          ))}
        </div>
      </div>

      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(({ product, variants, primaryImage }) => {
            const minPrice = variants.reduce(
              (min, v) => (v.price_paise < min ? v.price_paise : min),
              variants[0]?.price_paise ?? 0,
            );
            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group flex flex-col border border-line bg-white transition-colors hover:border-navy"
              >
                <div className="relative aspect-square overflow-hidden bg-[#EEF0F3]">
                  {primaryImage ? (
                    <StoreImage
                      src={primaryImage.storage_path}
                      alt={primaryImage.alt_text}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-copper uppercase">
                    {product.finish_family ?? product.category_slug}
                  </p>
                  <h2 className="mt-1 font-display text-base font-bold text-ink">{product.name}</h2>
                  <p className="mt-auto pt-3 text-sm font-semibold text-navy tabular-nums">
                    From {formatInrFromPaise(minPrice)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : fallbackCards.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackCards.map((product) => (
            <FlagshipProductCardView key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-line bg-surface p-10 text-center">
          <h2 className="font-display text-xl font-bold text-ink">
            Custom shade range available on order
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            Contact our Kanpur plant team for full shade cards (A01–A10 antique &amp; custom project
            batches), pack sizing, and GST trade pricing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/#bulk-trade"
              className="inline-flex h-10 items-center bg-navy-deep px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-copper"
            >
              Request Trade Quote →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
