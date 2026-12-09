import type { ReactNode } from "react";
import { Avatar } from "~/components/ui/avatar";
import { BoltIcon } from "~/components/ui/icons";
import type { Availability, ProfileDetails } from "~/types/profile-details";
import type { BannerTheme } from "../data/banner-themes";
import type { Badge } from "../lib/badges";
import type { getLevel } from "../lib/level";
import { getDisplayUrl, type ProfileLink } from "../lib/profile-links";
import { BadgeCoin } from "./badge-coin";
import { LinkIcon, type LinkIconKind } from "./link-icon";
import { FAINT, HAIRLINE, INK, MUTED, SURFACE } from "./profile-card";

const AVAILABILITY_LABELS: Record<Availability, string> = {
  open_to_work: "Open to work",
  freelance: "Available for freelance",
  collaborate: "Open to collaborate",
  learning: "Heads-down learning",
};

type MetaItem = { icon: LinkIconKind | "bolt"; label: string; href?: string };

type ProfileHeroProps = {
  details: ProfileDetails;
  theme: BannerTheme;
  headline: string;
  branch: string | null;
  joined: string | null;
  dailyMinutes: number;
  level: ReturnType<typeof getLevel>;
  xp: number;
  stats: { label: string; value: string | number }[];
  featuredBadges: Badge[];
  links: ProfileLink[];
  onOpenBadges: () => void;
};

function MetaList({ items }: { items: MetaItem[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 pt-1">
      {items.map((item) => (
        <li key={item.label} className={`inline-flex min-w-0 items-center gap-1.5 text-[13px] ${MUTED}`}>
          {item.icon === "bolt" ? <BoltIcon className="size-3.5 flex-none" /> : <LinkIcon kind={item.icon} className="size-3.5 flex-none" />}
          {item.href ? (
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="focus-ring truncate font-medium text-accent hover:underline">
              {item.label}
            </a>
          ) : (
            <span className="truncate">{item.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

const CONTACT_CHIP = `focus-ring inline-flex min-h-9 items-center gap-2 rounded-lg border ${HAIRLINE} text-[13px] font-semibold ${MUTED} transition-colors hover:border-accent hover:text-accent`;

function ContactRow({ contact, links }: { contact: ProfileDetails["contact"]; links: ProfileLink[] }) {
  const socials = links.filter((link) => link.id !== "website");
  if (!contact.email && !contact.phone && socials.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {contact.email && (
        <a href={`mailto:${contact.email}`} className="focus-ring inline-flex min-h-9 items-center gap-2 rounded-lg bg-accent px-3.5 text-[13px] font-semibold text-white transition-[filter] hover:brightness-110">
          <LinkIcon kind="email" /> Email me
        </a>
      )}
      {contact.phone && (
        <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={`${CONTACT_CHIP} px-3 ${INK}`}>
          <LinkIcon kind="phone" /> {contact.phone}
        </a>
      )}
      {socials.map((link) => (
        <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" title={link.label} className={`${CONTACT_CHIP} w-9 justify-center`}>
          <LinkIcon kind={link.id} className="size-4 flex-none" />
          <span className="sr-only">{link.label}</span>
        </a>
      ))}
    </div>
  );
}

function XpBar({ xp, level }: { xp: number; level: ProfileHeroProps["level"] }) {
  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className={`text-xs font-semibold tracking-[.07em] uppercase tabular-nums ${MUTED}`}>{xp} XP</span>
        <span className={`text-xs tabular-nums ${FAINT}`}>{level.next === null ? "Max level" : `${level.remaining} XP to level ${level.level + 1}`}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#f0f0ed] dark:bg-[#262629]">
        <div className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${level.percent}%` }} />
      </div>
    </div>
  );
}

// Banner, avatar and level on top; who they are, how to reach them and how far
// they have come below.
export function ProfileHero({ details, theme, headline, branch, joined, dailyMinutes, level, xp, stats, featuredBadges, links, onOpenBadges }: ProfileHeroProps): ReactNode {
  const { contact } = details;
  const website = links.find((link) => link.id === "website");
  const meta: MetaItem[] = [];
  if (contact.location) meta.push({ icon: "location", label: contact.location });
  if (website) meta.push({ icon: "website", label: getDisplayUrl(website.url), href: website.url });
  if (joined) meta.push({ icon: "calendar", label: `Joined ${joined}` });
  meta.push({ icon: "bolt", label: `${dailyMinutes} min a day` });

  return (
    <header className={`grid overflow-hidden rounded-3xl ${SURFACE}`}>
      <div className="relative h-40 max-[560px]:h-28" style={{ background: theme.background }}>
        {/* A soft floor so the avatar ring always sits on something calm, whatever the banner art does at its bottom edge. */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/25 to-transparent" aria-hidden="true" />
      </div>

      <div className="grid gap-5 px-7 pb-6 max-[480px]:px-5 max-[480px]:pb-5">
        <div className="flex items-end justify-between gap-4">
          <div className="relative -mt-14 max-[560px]:-mt-11">
            <Avatar seed={details.name || "you"} size="xl" className="ring-[5px] ring-white dark:ring-night-card" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-white tabular-nums ring-4 ring-white dark:ring-night-card" aria-hidden="true">
              LV {level.level}
            </span>
            <span className="sr-only">Level {level.level}</span>
          </div>

          {featuredBadges.length > 0 && (
            <button type="button" onClick={onOpenBadges} className="focus-ring group flex items-center rounded-full p-1" aria-label={`Featured badges: ${featuredBadges.map((badge) => badge.label).join(", ")}. See all badges`}>
              <span className="flex -space-x-2.5">
                {featuredBadges.map((badge) => (
                  <span key={badge.id} title={badge.label} className="rounded-full ring-[3px] ring-white transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none dark:ring-night-card">
                    <BadgeCoin badge={badge} size={40} />
                  </span>
                ))}
              </span>
            </button>
          )}
        </div>

        <div className="grid gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h1 className={`m-0 text-[30px] leading-[1.1] font-semibold tracking-[-.025em] max-[480px]:text-[26px] ${INK}`}>{details.name.trim() || "Learner"}</h1>
            {details.pronouns && <span className={`text-sm ${FAINT}`}>{details.pronouns}</span>}
          </div>
          <p className={`m-0 text-base leading-[1.45] ${INK}`}>
            {headline}
            {branch && <span className={FAINT}> · {branch}</span>}
          </p>
          {details.availability && (
            <span className="inline-flex items-center gap-2 justify-self-start rounded-full border border-accent/40 bg-accent/12 px-3 py-1 text-[12.5px] font-semibold text-accent">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              {AVAILABILITY_LABELS[details.availability]}
            </span>
          )}
          <MetaList items={meta} />
        </div>

        <ContactRow contact={contact} links={links} />
        <XpBar xp={xp} level={level} />

        <dl className={`m-0 grid grid-cols-4 border-t pt-4 ${HAIRLINE} max-[480px]:grid-cols-2 max-[480px]:gap-y-4`}>
          {stats.map((stat, index) => (
            <div key={stat.label} className={`flex flex-col gap-0.5 px-4 first:pl-0 max-[480px]:odd:pl-0 ${index > 0 ? `border-l ${HAIRLINE} max-[480px]:odd:border-l-0` : ""}`}>
              <dt className={`text-xs ${MUTED}`}>{stat.label}</dt>
              <dd className={`m-0 text-[22px] font-semibold tracking-[-.02em] tabular-nums ${INK}`}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
