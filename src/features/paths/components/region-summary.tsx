import { Button } from "~/components/ui/button";
import { BookOpenIcon, ChecklistIcon } from "~/components/ui/icons";
import { assetUrl } from "~/config/assets";
import type { DerivedRegion } from "../api/paths-api";

export type Resource = "cheatsheet" | "guidebook";

type RegionSummaryProps = {
  className?: string;
  region: DerivedRegion;
  // Tailwind colour class for the "Region n" eyebrow.
  accent: string;
  onOpenResource: (resource: Resource) => void;
};

const RESOURCE_BUTTON = "inline-flex min-h-11 items-center justify-center gap-2 px-3 text-xs font-semibold max-tab:size-11 max-tab:px-0";

// The region the selected lesson belongs to: its art, summary and the two
// reference books. Pinned beside the route on desktop. Below that it is a
// header for the route, not a card to read, so it folds into one slim row:
// art, name and the two books, with the summary kept only where there is
// room for it (tablet) and the books down to their icons on phones.
export function RegionSummary({ region, accent, onOpenResource, className = "" }: RegionSummaryProps) {
  return (
    <aside className={`sticky top-[86px] grid grid-cols-1 gap-3.5 rounded-2xl border border-[#eeeeeb] bg-white px-7 pt-[26px] pb-7 shadow-[0_2px_6px_rgba(20,20,20,0.06)] max-[900px]:static max-[900px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[900px]:items-center max-[900px]:gap-x-4 max-[900px]:gap-y-1 max-[900px]:px-5 max-[900px]:py-4 max-tab:gap-x-3 max-tab:px-3.5 max-tab:py-3 dark:border-night-line dark:bg-night-card dark:shadow-none ${className}`}>
      <div className="relative -mt-1.5 mb-1 grid min-h-[178px] place-items-center after:absolute after:bottom-[15px] after:left-1/2 after:h-3.5 after:w-[166px] after:-translate-x-1/2 after:rounded-full after:bg-black/12 max-[900px]:col-start-1 max-[900px]:row-span-3 max-[900px]:row-start-1 max-[900px]:m-0 max-[900px]:min-h-0 max-[900px]:after:hidden max-tab:row-span-2 dark:after:bg-black/50">
        {/* eslint-disable-next-line @next/next/no-img-element -- local path art */}
        <img
          className="relative z-1 block size-[174px] -rotate-2 object-contain max-[900px]:size-[84px] max-tab:size-12"
          src={assetUrl(region.image)}
          alt=""
        />
      </div>
      <span className={`text-[11px] font-semibold tracking-[.1em] uppercase max-[900px]:col-start-2 max-[900px]:row-start-1 ${accent}`}>{region.level}</span>
      <h1
        id="path-detail-title"
        className="-mt-0.5 text-[30px] font-semibold text-neutral-800 max-[900px]:col-start-2 max-[900px]:row-start-2 max-[900px]:mt-0 max-[900px]:text-[22px] max-[900px]:leading-tight max-tab:line-clamp-2 max-tab:text-base dark:text-night-ink"
      >
        {region.title}
      </h1>
      <p className="-mt-0.5 mb-1 max-w-[29ch] text-sm leading-[1.55] text-ink-soft max-[900px]:col-start-2 max-[900px]:row-start-3 max-[900px]:m-0 max-[900px]:max-w-[52ch] max-tab:hidden dark:text-night-soft">
        {region.summary}
      </p>
      <div className="mt-1 grid grid-cols-2 gap-3 border-t border-[#eeeeeb] pt-[18px] max-[900px]:col-start-3 max-[900px]:row-span-3 max-[900px]:row-start-1 max-[900px]:mt-0 max-[900px]:gap-2 max-[900px]:border-t-0 max-[900px]:pt-0 max-tab:row-span-2 dark:border-night-line">
        <Button variant="neutral" className={RESOURCE_BUTTON} onClick={() => onOpenResource("cheatsheet")}>
          <ChecklistIcon className="size-4" />
          <span className="max-tab:sr-only">Cheatsheet</span>
        </Button>
        <Button variant="neutral" className={RESOURCE_BUTTON} onClick={() => onOpenResource("guidebook")}>
          <BookOpenIcon className="size-4" />
          <span className="max-tab:sr-only">Guidebook</span>
        </Button>
      </div>
    </aside>
  );
}
