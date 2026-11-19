import { CoinIcon } from "~/components/ui/game-icon";
import type { LeaderboardEntry } from "~/types/leaderboard";
import type { BoardItem } from "../lib/board-window";
import { LeaderboardRow, type Zone } from "./leaderboard-row";

// Marks a cutoff. The arrow points at the zone the label names: promotion is
// everything above its line, demotion everything below.
function ZoneDivider({ label, className, line }: { label: string; className: string; line: string }) {
  return (
    <div className={`mx-3.5 my-2 flex items-center gap-2.5 text-[11px] font-bold tracking-[.08em] uppercase ${className}`} role="separator" aria-label={label}>
      <span className={`h-px flex-1 opacity-40 ${line}`} />
      {label}
      <span className={`h-px flex-1 opacity-40 ${line}`} />
    </div>
  );
}

type StandingsListProps = {
  label: string;
  items: BoardItem[];
  onSelect?: (entry: LeaderboardEntry) => void;
};

export function StandingsList({ label, items, onSelect }: StandingsListProps) {
  // Rows above the promotion line are in its zone, rows below the demotion line in that one.
  const promotionLine = items.findIndex((item) => item.type === "promotion-line");
  const demotionLine = items.findIndex((item) => item.type === "demotion-line");
  const zoneAt = (index: number): Zone | undefined =>
    index < promotionLine ? "promotion" : demotionLine !== -1 && index > demotionLine ? "demotion" : undefined;

  return (
    <ol className="m-0 grid list-none rounded-3xl bg-white p-1.5 shadow-[0_1px_3px_rgba(20,20,20,0.06)] dark:bg-[#1a1a1c] dark:shadow-none" aria-label={label}>
      <li className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3.5 px-3.5 pt-3 pb-2 text-[10px] font-semibold tracking-[.08em] text-[#737371] uppercase max-tab:grid-cols-[22px_minmax(0,1fr)_auto] max-tab:gap-2.5 max-tab:px-2.5 dark:text-[#7d7d80]">
        <span className="text-center">#</span>
        <span>Learner</span>
        <CoinIcon className="text-sm" />
      </li>
      {items.map((item, index) => {
        switch (item.type) {
          case "gap":
            return (
              <li key={`gap-${index}`} className="py-1.5 text-center text-xs text-[#737371] dark:text-[#7d7d80]">
                <span aria-hidden="true" className="tracking-[.3em]">···</span> {item.hiddenCount} more
              </li>
            );
          case "promotion-line":
            return (
              <li key="promotion-line">
                <ZoneDivider label="↑ Promotion zone" className="text-[#04adc0]" line="bg-[#04adc0]" />
              </li>
            );
          case "demotion-line":
            return (
              <li key="demotion-line">
                <ZoneDivider label="↓ Demotion zone" className="text-[#ff676d]" line="bg-[#ff676d]" />
              </li>
            );
          case "row":
            return (
              // The learner's own row follows the screen up from the bottom
              // until it is reached, so their place is always in view.
              <li key={item.entry.id} className={item.entry.isCurrentUser ? "sticky bottom-3 z-1" : ""}>
                <LeaderboardRow entry={item.entry} zone={zoneAt(index)} onSelect={onSelect} />
              </li>
            );
        }
      })}
    </ol>
  );
}
