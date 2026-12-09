import { CheckIcon, TrophyIcon } from "~/components/ui/icons";
import type { ProfileMilestone, ProfileRegion } from "../api/profile-page-api";
import { formatMonth, formatRange } from "../lib/format-date";
import { FAINT, INK, MUTED, ProfileCard } from "./profile-card";

// Date on the left, the entry on the right; stacked on a phone.
const DATED_ROW = "grid grid-cols-[124px_minmax(0,1fr)] gap-6 max-[620px]:grid-cols-1 max-[620px]:gap-1.5";
const DATE = `text-[13px] font-medium leading-normal max-[620px]:order-2 ${MUTED}`;
const BODY = "text-sm leading-[1.65] text-neutral-600 dark:text-[#b2b2b6]";

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="8" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function ExperienceEntry({ region, pathTitle }: { region: ProfileRegion; pathTitle: string }) {
  const complete = region.lessonsCompleted === region.lessonsTotal;

  return (
    <li className={DATED_ROW}>
      <span className={DATE}>{formatRange(region.firstCompletedAt, region.lastCompletedAt) ?? "In progress"}</span>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`m-0 text-base font-semibold tracking-[-.01em] ${INK}`}>{region.title}</h3>
          {complete ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#168a46]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#168a46] dark:bg-[#168a46]/20 dark:text-[#6ee7a8]">
              <CheckIcon className="size-3" /> Completed
            </span>
          ) : (
            <span className="rounded-full bg-[#2563eb]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563eb] dark:bg-[#2563eb]/20 dark:text-[#88bdf2]">In progress</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
          <span className={MUTED}>{pathTitle}</span>
          <span className={FAINT}>·</span>
          <span className={`tabular-nums ${FAINT}`}>
            {region.lessonsCompleted} of {region.lessonsTotal} module{region.lessonsTotal === 1 ? "" : "s"} completed
            {region.milestonesTotal > 0 && ` · ${region.milestonesTotal} milestone${region.milestonesTotal === 1 ? "" : "s"}`}
          </span>
        </div>
        {region.summary && <p className={`m-0 max-w-[64ch] ${BODY}`}>{region.summary}</p>}
        {region.goals.length > 0 && (
          <ul className="m-0 grid list-none gap-2 p-0 pt-1">
            {region.goals.slice(0, 4).map((goal) => (
              <li key={goal} className={`flex gap-2.5 text-[13.5px] leading-[1.55] ${BODY}`}>
                <span className="mt-2 size-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
                {goal}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export function ExperienceSection({ regions, pathTitle }: { regions: ProfileRegion[]; pathTitle: string }) {
  const started = regions.filter((region) => region.lessonsCompleted > 0);

  return (
    <ProfileCard title="Experience and practical projects" icon={BriefcaseIcon}>
      {started.length === 0 ? (
        <p className={`m-0 max-w-[60ch] text-sm leading-[1.7] ${MUTED}`}>
          Nothing here yet. Complete a learning module and it appears as an entry with verified dates and what you can now do.
        </p>
      ) : (
        <ol className="m-0 grid list-none gap-7 p-0">
          {started.map((region) => (
            <ExperienceEntry key={region.id} region={region} pathTitle={pathTitle} />
          ))}
        </ol>
      )}
    </ProfileCard>
  );
}

export function MilestonesSection({ milestones }: { milestones: ProfileMilestone[] }) {
  if (milestones.length === 0) return null;

  return (
    <ProfileCard title="Milestones and credentials" icon={TrophyIcon}>
      <ul className="m-0 grid list-none gap-4 p-0">
        {milestones.map((milestone) => (
          <li key={milestone.id} className={DATED_ROW}>
            <span className={DATE}>{formatMonth(milestone.completedAt) ?? ""}</span>
            <div className="grid min-w-0 gap-0.5">
              <span className={`flex items-baseline gap-2 text-sm font-semibold ${INK}`}>
                <CheckIcon className="size-3.5 flex-none translate-y-0.5 text-amber-400" />
                {milestone.title}
              </span>
              <span className={`text-xs ${MUTED}`}>Milestone passed · {milestone.regionTitle}</span>
            </div>
          </li>
        ))}
      </ul>
    </ProfileCard>
  );
}
