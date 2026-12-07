import { TrophyIcon } from "~/components/ui/icons";
import { byClosest, getNextBadge, type Badge } from "../lib/badges";
import { BadgeCoin } from "./badge-coin";
import { FAINT, HAIRLINE, INK, MUTED, ProfileCard, QUIET_BUTTON } from "./profile-card";

const SLOTS = 8;

// A slice of the collection: what has been earned, topped up with the badges
// closest to being earned. The full set lives in the drawer.
function BadgeShelf({ badges }: { badges: Badge[] }) {
  const shown = [...badges.filter((badge) => badge.earned).slice(-SLOTS), ...byClosest(badges)].slice(0, SLOTS);

  return (
    <ul className="m-0 grid list-none grid-cols-4 gap-x-2 gap-y-4 p-0">
      {shown.map((badge) => (
        <li key={badge.id} className="grid justify-items-center gap-1.5 text-center" title={badge.earned ? badge.label : `${badge.label}: ${badge.description}`}>
          <BadgeCoin badge={badge} size={46} />
          <span className={`line-clamp-2 text-[11px] leading-[1.3] ${badge.earned ? MUTED : FAINT}`}>{badge.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function BadgesCard({ badges, onOpen }: { badges: Badge[]; onOpen: () => void }) {
  const earned = badges.filter((badge) => badge.earned).length;
  const next = getNextBadge(badges);
  const remaining = next?.progress ? next.progress.target - next.progress.current : 0;

  return (
    <ProfileCard
      title="Badges"
      icon={TrophyIcon}
      action={
        <button type="button" className={QUIET_BUTTON} onClick={onOpen}>
          View all
        </button>
      }
    >
      <div className="grid gap-4">
        <span className={`text-[13px] ${MUTED}`}>
          <strong className={`font-semibold ${INK}`}>{earned}</strong> of {badges.length} collected
        </span>
        <BadgeShelf badges={badges} />
        {next?.progress && (
          <div className={`flex items-center gap-3 rounded-2xl border p-3 ${HAIRLINE}`}>
            <BadgeCoin badge={next} size={34} />
            <div className="grid min-w-0 gap-0.5">
              <span className={`text-xs ${FAINT}`}>Closest next</span>
              <span className={`truncate text-[13px] font-semibold ${INK}`}>{next.label}</span>
              <span className={`text-xs tabular-nums ${MUTED}`}>
                {remaining} {remaining === 1 ? next.progress.noun.replace(/s$/, "") : next.progress.noun} to go
              </span>
            </div>
          </div>
        )}
      </div>
    </ProfileCard>
  );
}
