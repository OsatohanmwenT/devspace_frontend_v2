import type { CSSProperties } from "react";
import type { Badge } from "../lib/badges";

// The glyph says which ladder a badge belongs to; the coin itself says only
// earned or not, with no numbers on its face.
const GLYPHS = {
  streak: <path d="M12 3c.5 3-2.5 4.5-2.5 8a2.5 2.5 0 0 0 5 0c0-1-.5-2-1-2.5 2 .5 4 2.8 4 5.5a5.5 5.5 0 0 1-11 0C6.5 8.5 11 7 12 3Z" fill="currentColor" />,
  learning: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM13 4h5.5A1.5 1.5 0 0 1 20 5.5v12a1.5 1.5 0 0 1-1.5 1.5H13V4Z" fill="currentColor" />,
  milestone: <path d="M6 3.5v17M6 4.5h11l-2.75 4L17 12.5H6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  region: <path d="m12 3 8.5 4.75L12 12.5 3.5 7.75 12 3Zm-8.5 9L12 16.75 20.5 12M3.5 16.25 12 21l8.5-4.75" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />,
  practice: <path d="M3 9.5v5M6 7v10M18 7v10M21 9.5v5M6 12h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />,
  xp: <path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6l1-8Z" fill="currentColor" />,
  league: <path d="M4 8.5 8 12l4-6.5 4 6.5 4-3.5-1.75 10H5.75L4 8.5Z" fill="currentColor" />,
  podium: <path d="M9 10h6v10H9V10Zm-6 4h6v6H3v-6Zm12 2h6v4h-6v-4ZM12 3l1 2.2 2.3.3-1.7 1.6.4 2.4L12 8.4 10 9.5l.4-2.4-1.7-1.6 2.3-.3L12 3Z" fill="currentColor" />,
  profile: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.5 8.5c.6-3.6 3.6-6 7.5-6s6.9 2.4 7.5 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />,
  links: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />,
};

function glyphFor(badge: Badge) {
  if (badge.id.startsWith("milestone")) return GLYPHS.milestone;
  if (badge.id.startsWith("region")) return GLYPHS.region;
  if (badge.id === "season-reward") return GLYPHS.podium;
  if (badge.id === "profile-links") return GLYPHS.links;
  return GLYPHS[badge.category];
}

// Earned: a minted coin in the badge's own colour (gold unless it has a tint).
// Unearned: a quiet, empty disc.
const EARNED =
  "bg-[radial-gradient(circle_at_35%_28%,color-mix(in_srgb,var(--coin)_28%,#fffbe8)_0%,var(--coin)_40%,color-mix(in_srgb,var(--coin)_78%,#5a3a00)_78%,color-mix(in_srgb,var(--coin)_62%,#3a2500)_100%)] text-[color-mix(in_srgb,var(--coin)_38%,#2a1a00)] shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.35),inset_0_-3px_6px_rgb(0_0_0/0.22),0_4px_10px_color-mix(in_srgb,var(--coin)_35%,transparent)] before:border-white/45";
const UNEARNED =
  "bg-[radial-gradient(circle_at_50%_28%,#fff_0%,#eef0f3_78%)] text-[#b3b7c0] shadow-[inset_0_0_0_1px_#e1e3e8,inset_0_2px_5px_rgb(15_23_42/0.08)] before:border-slate-900/6 dark:bg-[radial-gradient(circle_at_50%_30%,rgb(255_255_255/0.08),rgb(255_255_255/0.02)_72%)] dark:text-white/30 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),inset_0_2px_6px_rgb(0_0_0/0.45)] dark:before:border-white/7";

export function BadgeCoin({ badge, size = 48 }: { badge: Badge; size?: number }) {
  const style = { width: size, height: size, "--coin": badge.tint ?? "#f5c542" } as CSSProperties;
  return (
    <span
      className={`relative grid flex-none place-items-center rounded-full before:absolute before:inset-[11%] before:rounded-full before:border before:content-[''] ${badge.earned ? EARNED : UNEARNED}`}
      style={style}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="relative size-[46%]">
        {glyphFor(badge)}
      </svg>
    </span>
  );
}
