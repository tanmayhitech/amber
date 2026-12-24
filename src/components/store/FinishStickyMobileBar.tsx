import {
  buildShadeOrbBackground,
  type FinishFamilyKind,
  type FinishPackOption,
  type FinishShade,
} from '@/features/catalog/showcase';

interface FinishStickyMobileBarProps {
  readonly family: FinishFamilyKind;
  readonly activeShade: FinishShade;
  readonly activePack: FinishPackOption;
  readonly formattedTotal: string;
  readonly isJustAdded: boolean;
  readonly onAddToBag: () => void;
}

export function FinishStickyMobileBar({
  family,
  activeShade,
  activePack,
  formattedTotal,
  isJustAdded,
  onAddToBag,
}: FinishStickyMobileBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/96 px-4 py-2.5 shadow-[0_-8px_24px_rgba(14,14,16,0.08)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-7.5 w-7.5 shrink-0 rounded-full ring-1 ring-black/15"
            style={{ background: buildShadeOrbBackground(activeShade, family) }}
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-xs font-bold text-ink">{activeShade.name}</p>
            <p className="font-sans text-[11px] font-semibold text-muted tabular-nums">
              {formattedTotal} · {activePack.label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onAddToBag}
          className={`btn-primary-lux h-11 min-w-[116px] shrink-0 cursor-pointer rounded-[3px] px-4.5 text-[11px] font-bold tracking-[0.1em] whitespace-nowrap uppercase ${
            isJustAdded ? 'is-added' : ''
          }`}
        >
          <span className="relative z-10 inline-flex items-center justify-center">
            {isJustAdded ? (
              <span key="ok" className="qty-pop">
                Added
              </span>
            ) : (
              <span>Add to Bag</span>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
