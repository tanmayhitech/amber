import type { CSSProperties } from 'react';
import Image from 'next/image';

/**
 * SINGLE image wrapper for the entire application (around next/image).
 * - Supports local `/preview/*.webp` paths AND Supabase Storage paths.
 * - Uses quality={90} by default so metallic gradients stay razor-sharp.
 * - Sets priority + fetchPriority="high" ONLY on the single above-the-fold LCP image.
 */
export interface StoreImageProps {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
  readonly fill?: boolean;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly quality?: 75 | 90 | 95;
  readonly className?: string;
  readonly objectPosition?: string;
  readonly style?: CSSProperties;
}

export function resolveStorageUrl(storagePath: string): string | null {
  if (storagePath.startsWith('https://') || storagePath.startsWith('/')) return storagePath;
  const baseUrl = process.env['NEXT_PUBLIC_SUPABASE_URL'];
  if (!baseUrl) return null;
  const trimmed = baseUrl.replace(/\/+$/, '');
  const cleanPath = storagePath.replace(/^\/+/, '');
  return `${trimmed}/storage/v1/object/public/catalog-media/${cleanPath}`;
}

export function StoreImage({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes,
  priority = false,
  quality = 90,
  className = '',
  objectPosition = '50% 50%',
  style,
}: StoreImageProps) {
  const resolved = resolveStorageUrl(src);
  if (!resolved) {
    return null;
  }
  // Skip Next.js re-compression on already-optimized local /preview/* WebP/PNG assets
  // to avoid triple lossy transcoding (especially on smooth dark metallic gradients).
  const isLocalPreview = resolved.startsWith('/preview/');

  if (fill) {
    return (
      <Image
        src={resolved}
        alt={alt}
        fill
        unoptimized={isLocalPreview}
        quality={quality}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        style={{ objectPosition, ...style }}
      />
    );
  }

  return (
    <Image
      src={resolved}
      alt={alt}
      width={width ?? 800}
      height={height ?? 800}
      unoptimized={isLocalPreview}
      quality={quality}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      style={{ objectPosition, ...style }}
    />
  );
}
