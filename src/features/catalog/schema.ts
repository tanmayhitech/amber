import { z } from 'zod';

/**
 * Shared Zod schemas for catalog filtering & admin product management.
 */

export const catalogFilterSchema = z.object({
  category: z.string().trim().max(80).optional(),
  search: z.string().trim().max(80).optional(),
  sort: z.enum(['featured', 'price_asc', 'price_desc']).default('featured'),
  limit: z.number().int().min(1).max(60).default(24),
  offset: z.number().int().min(0).default(0),
});

export const presignUploadSchema = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  sizeBytes: z
    .number()
    .int()
    .min(1)
    .max(5 * 1024 * 1024, 'Max upload size is 5 MB'),
  folder: z.enum(['products', 'home', 'categories']),
});
