import { CheckIcon, ChecklistIcon } from "~/components/ui/icons";
import { CoinIcon } from "~/components/ui/game-icon";
import { TierMedal } from "~/components/ui/tier-medal";
import type { ProfilePageData } from "../api/profile-page-api";
import { getDisplayUrl, type ProfileLink, type ProfileQuest } from "../lib/profile-links";
import { LinkIcon, type LinkIconKind } from "./link-icon";
import { FAINT, HAIRLINE, INK, MUTED, ProfileCard } from "./profile-card";

function FlagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 3v18M6 4h11l-3 4 3 4H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrendingUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m3 17 6-6 4 4 8-8M15 7h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ContactRow = { key: string; icon: LinkIconKind; label: string; href: string; external: boolean; visibility?: boolean };

// Phone and email are private until switched on, so the owner's card says which
// ones a visitor can see.
function VisibilityTag({ isPublic }: { isPublic: boolean }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${isPublic ? "bg-[#168a46]/15 text-[#168a46] dark:text-[#6ee7a8]" : `bg-[#f0f0ed] dark:bg-[#262629] ${FAINT}`}`}>
      {isPublic ? "Public" : "Only you"}
    </span>
  );
}

function ChainIcon({ className }: { className?: string }) {
  return <LinkIcon kind="link" className={className} />;
}

export function ContactCard({ contact, links }: { contact: ProfilePageData["details"]["contact"]; links: ProfileLink[] }) {
  const rows: ContactRow[] = [];
  if (contact.email) rows.push({ key: "email", icon: "email", label: contact.email, href: `mailto:${contact.email}`, external: false, visibility: contact.showEmail });
  if (contact.phone) rows.push({ key: "phone", icon: "phone", label: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`, external: false, visibility: contact.showPhone });
  for (const link of links) rows.push({ key: link.id, icon: link.id, label: getDisplayUrl(link.url), href: link.url, external: true });

  return (
    <ProfileCard title="Contact and links" icon={ChainIcon}>
      {rows.length === 0 ? (
        <p className={`m-0 text-[13.5px] leading-relaxed ${MUTED}`}>Your GitHub, portfolio and how to reach you will show here once you add them.</p>
      ) : (
        <ul className="m-0 grid list-none gap-0.5 p-0">
          {rows.map((row) => (
            <li key={row.key}>
              <a
                href={row.href}
                {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`focus-ring -mx-2 flex min-h-10 items-center gap-3 rounded-lg px-2 text-[13.5px] hover:bg-black/5 dark:hover:bg-white/5 ${INK}`}
              >
                <span className="grid size-7 flex-none place-items-center rounded-lg bg-accent/12 text-accent">
                  <LinkIcon kind={row.icon} className="size-[15px]" />
                </span>
                <span className="min-w-0 flex-1 truncate">{row.label}</span>
                {row.visibility !== undefined && <VisibilityTag isPublic={row.visibility} />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </ProfileCard>
  );
}

export function StandingCard({ league, seasonCoins }: { league: ProfilePageData["league"]; seasonCoins: number }) {
  return (
    <ProfileCard title="Cohort standing" icon={TrendingUpIcon}>
      <div className="flex items-center gap-3">
        <TierMedal color={league.color} state="current" size={44} />
        <div className="grid gap-0.5">
          <span className={`text-[15px] font-medium ${INK}`}>{league.name}</span>
          <span className={`inline-flex items-center gap-1 text-[13px] tabular-nums ${MUTED}`}>
            {seasonCoins} <CoinIcon /> this season
          </span>
        </div>
      </div>
    </ProfileCard>
  );
}

export function QuestsCard({ items, percent }: { items: ProfileQuest[]; percent: number }) {
  if (percent === 100) return null;
  return (
    <ProfileCard title="Profile quests" icon={ChecklistIcon}>
      <div className="grid gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <span className={`text-[13px] ${MUTED}`}>{percent}% complete</span>
          <span className={`text-xs tabular-nums ${FAINT}`}>
            {items.filter((item) => item.complete).length} / {items.length}
          </span>
        </div>
        <ul className="m-0 grid list-none gap-2.5 p-0">
          {items.map((item) => (
            <li key={item.label} className="flex items-center gap-2.5">
              <span className={`grid size-5 flex-none place-items-center rounded-full ${item.complete ? "bg-accent text-white" : `border ${HAIRLINE}`}`} aria-hidden="true">
                {item.complete && <CheckIcon className="size-3" />}
              </span>
              <span className={`text-[13px] ${item.complete ? `line-through ${FAINT}` : INK}`}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </ProfileCard>
  );
}

export function NextMilestoneCard({ milestone }: { milestone: NonNullable<ProfilePageData["nextMilestone"]> }) {
  return (
    <ProfileCard title="Next milestone" icon={FlagIcon}>
      <div className="grid gap-1">
        <span className={`text-[15px] font-medium ${INK}`}>{milestone.title}</span>
        <span className={`text-[13px] ${MUTED}`}>{milestone.lessonsUntil === 0 ? "Up next" : `${milestone.lessonsUntil} module${milestone.lessonsUntil === 1 ? "" : "s"} away`}</span>
      </div>
    </ProfileCard>
  );
}
