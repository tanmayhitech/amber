import { StoreImage } from '@/components/media/StoreImage';
import type { FinishGallerySample, FinishShade } from '@/features/catalog/showcase';

interface FinishSampleGalleryProps {
  readonly samples: readonly FinishGallerySample[];
  readonly activeSample: FinishGallerySample;
  readonly previewShade: FinishShade;
  readonly isLargePalette: boolean;
  readonly onSelectSample: (sampleId: string) => void;
}

export function FinishSampleGallery({
  samples,
  activeSample,
  previewShade,
  isLargePalette,
  onSelectSample,
}: FinishSampleGalleryProps) {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-3.5">
      <div
        className={`relative overflow-hidden rounded-[4px] bg-navy-deep ring-1 ring-black/8 ${
          isLargePalette
            ? 'h-[224px] sm:h-[360px] lg:h-[428px]'
            : 'h-[220px] sm:h-[350px] lg:h-[388px]'
        }`}
      >
        <StoreImage
          src={activeSample.src}
          alt={activeSample.alt}
          fill
          priority
          objectPosition={activeSample.objectPosition ?? '50% 50%'}
          sizes="(max-width: 1024px) 100vw, 54vw"
          className="object-cover transition-all duration-500 ease-out"
          style={{ filter: previewShade.sampleFilter }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-500"
          style={{
            backgroundColor: previewShade.midHex,
            mixBlendMode: previewShade.tintBlendMode,
            opacity: previewShade.tintOpacity,
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(14,14,16,0) 34%, rgba(14,14,16,0.34) 100%)',
          }}
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {samples.map((sample) => {
          const active = sample.id === activeSample.id;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample.id)}
              className={`group relative h-12 cursor-pointer overflow-hidden rounded-[3px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[76px] ${
                active
                  ? 'ring-2 ring-ink ring-offset-2 ring-offset-white'
                  : 'opacity-72 ring-1 ring-black/12 hover:opacity-100'
              }`}
            >
              <StoreImage
                src={sample.src}
                alt={sample.label}
                fill
                objectPosition={sample.objectPosition ?? '50% 50%'}
                sizes="200px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="sr-only">{sample.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
