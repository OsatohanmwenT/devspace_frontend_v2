import { Button } from "~/components/ui/button";
import { BookOpenIcon, ChecklistIcon } from "~/components/ui/icons";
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

// The region the selected lesson belongs to: its name, summary and the two
// reference books, as a flat panel pinned beside the route on desktop. Below
// that it is a header for the route: the summary stays where there is room
// for it (tablet) and the books shrink to their icons on phones.
export function RegionSummary({ region, accent, onOpenResource, className = "" }: RegionSummaryProps) {
  return (
    <aside className={`sticky top-[86px] grid grid-cols-1 gap-3 rounded-3xl bg-[#f5f3ee] p-7 max-[900px]:static max-[900px]:grid-cols-[minmax(0,1fr)_auto] max-[900px]:items-center max-[900px]:gap-x-4 max-[900px]:gap-y-1 max-[900px]:px-5 max-[900px]:py-4 max-tab:px-4 max-tab:py-3 dark:bg-night-card ${className}`}>
      <span className={`text-[11px] font-semibold tracking-[.1em] uppercase max-[900px]:col-start-1 max-[900px]:row-start-1 ${accent}`}>{region.level}</span>
      <h1
        id="path-detail-title"
        className="text-[28px] leading-tight font-semibold text-neutral-800 max-[900px]:col-start-1 max-[900px]:row-start-2 max-[900px]:text-[22px] max-tab:line-clamp-2 max-tab:text-base dark:text-night-ink"
      >
        {region.title}
      </h1>
      <p className="m-0 mb-2 max-w-[34ch] text-sm leading-[1.55] text-ink-soft max-[900px]:col-start-1 max-[900px]:row-start-3 max-[900px]:m-0 max-[900px]:max-w-[52ch] max-tab:hidden dark:text-night-soft">
        {region.summary}
      </p>
      <div className="grid grid-cols-2 gap-3 max-[900px]:col-start-2 max-[900px]:row-span-3 max-[900px]:row-start-1 max-[900px]:gap-2">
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
