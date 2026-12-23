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
            <p className="truncate font-display text-xs font-bold text-ink">
              {activeShade.name} · {activeShade.code}
            </p>
            <p className="text-[11px] font-medium text-muted tabular-nums">
              {formattedTotal} · {activePack.label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onAddToBag}
          className="btn-lux h-10 shrink-0 cursor-pointer rounded-[2px] bg-copper px-4 text-[11px] font-bold tracking-[0.06em] whitespace-nowrap text-white uppercase hover:bg-navy-deep"
        >
          {isJustAdded ? 'Added ✓' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
