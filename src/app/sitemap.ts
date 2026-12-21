import type { MetadataRoute } from 'next';
import { BRAND_CONFIG } from '@/config/brand';
import { COMPANION_CATEGORIES, FINISH_FAMILY_CARDS } from '@/features/catalog/showcase';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/collections/all',
    '/about',
    '/help',
    '/contact',
    '/track-order',
    ...FINISH_FAMILY_CARDS.map((f) => `/collections/${f.slug}`),
    ...COMPANION_CATEGORIES.map((c) => `/collections/${c.slug}`),
  ];

  const now = new Date();
  return staticPaths.map((path) => ({
    url: `${BRAND_CONFIG.siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));
}
