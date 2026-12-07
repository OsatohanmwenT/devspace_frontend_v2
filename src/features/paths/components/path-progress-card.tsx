import type { ReactNode } from "react";

type PathProgressCardProps = {
  title: string;
  subtitle: ReactNode;
  // Percent complete; leave out to show `badge` in its place.
  progress?: number;
  badge?: string;
  actionLabel: string;
  onOpen: () => void;
};

export function PathProgressCard({ title, subtitle, progress, badge, actionLabel, onOpen }: PathProgressCardProps) {
  return (
    <button
      type="button"
      data-cuelume-press="pulse"
      data-cuelume-release="release"
      aria-label={`${actionLabel} ${title}`}
      onClick={onOpen}
      className="focus-ring flex w-full items-center justify-between gap-6 rounded-2xl border border-[#d4d4d4] bg-white px-5 py-3.5 text-left shadow-[0_2px_6px_rgba(20,20,20,0.06)] transition-[border-color,background,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#fafafa] max-tab:flex-col max-tab:gap-4 dark:border-night-line dark:bg-night-card dark:shadow-none dark:hover:border-[#525252] dark:hover:bg-[#252525]"
    >
      <div className="grid w-full min-w-0 gap-0.5">
        <h3 className="truncate text-[17px] leading-tight font-medium text-neutral-800 dark:text-night-ink">{title}</h3>
        <p className="line-clamp-2 text-[13px] leading-normal text-ink-soft dark:text-night-soft">{subtitle}</p>
      </div>
      <span className="flex w-full items-center gap-4 tab:w-auto tab:flex-none">
        {progress === undefined ? (
          <span className="flex-1">
            {badge && (
              <span className="inline-flex rounded-full bg-[#e2f6e8] px-2 py-1 text-[10px] font-bold tracking-[.08em] text-[#168a46] uppercase dark:bg-[#1d3b2a] dark:text-[#8ee6ad]">
                {badge}
              </span>
            )}
          </span>
        ) : (
          <span className="flex flex-1 items-center gap-3 tab:w-60 tab:flex-none" aria-hidden="true">
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#ececea] dark:bg-[#333336]">
              <span className="absolute inset-y-0 left-0 rounded-full bg-[#16a34a]" style={{ width: `${progress}%` }} />
            </span>
            <span className="w-9 text-right text-xs font-semibold text-ink-soft tabular-nums dark:text-night-soft">{progress}%</span>
          </span>
        )}
        <span className="flex-none rounded-lg bg-[#15803d] px-5 py-2.5 text-[13px] font-semibold text-white">{actionLabel}</span>
      </span>
    </button>
  );
}
