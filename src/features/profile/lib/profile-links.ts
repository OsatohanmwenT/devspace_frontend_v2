import type { ProfileContact, ProfileDetails } from "~/types/profile-details";

export type SocialId = "github" | "linkedin" | "x";
export type ProfileLink = { id: "website" | SocialId; label: string; url: string };

// Social handles are stored as whatever the learner typed (a bare username, an
// @handle or a full URL) and only turned into a link when shown, so the edit
// form can hand back exactly what they entered.
export const SOCIAL_FIELDS: { id: SocialId; label: string; base: string; placeholder: string }[] = [
  { id: "github", label: "GitHub", base: "https://github.com/", placeholder: "username" },
  { id: "linkedin", label: "LinkedIn", base: "https://www.linkedin.com/in/", placeholder: "username" },
  { id: "x", label: "X", base: "https://x.com/", placeholder: "@handle" },
];

export function isWebUrl(value: string) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function websiteUrl(raw: string) {
  const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return isWebUrl(url) && url.includes(".") ? url : null;
}

function socialUrl(base: string, raw: string) {
  if (/^https?:\/\//i.test(raw)) return isWebUrl(raw) ? raw : null;
  const handle = raw.replace(/^@/, "").replace(/^(www\.)?[a-z]+\.com\/(in\/)?/i, "").replace(/\/+$/, "");
  return /^[\w.-]+$/.test(handle) ? `${base}${handle}` : null;
}

// A website shown as text drops the scheme and trailing slash.
export const getDisplayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

// Every contact field that resolves to a real URL: the website, then the socials.
export function getProfileLinks(contact: ProfileContact): ProfileLink[] {
  const website = contact.website.trim() ? websiteUrl(contact.website.trim()) : null;
  const links: (ProfileLink | null)[] = [
    website ? { id: "website", label: "Website", url: website } : null,
    ...SOCIAL_FIELDS.map((field) => {
      const raw = contact[field.id].trim();
      const url = raw ? socialUrl(field.base, raw) : null;
      return url ? { id: field.id, label: field.label, url } : null;
    }),
  ];
  return links.filter((link): link is ProfileLink => link !== null);
}

export type ProfileQuest = { label: string; complete: boolean };

// The short checklist that turns a bare profile into one worth sharing.
export function getProfileQuests(details: ProfileDetails, lessonsCompleted: number) {
  const items: ProfileQuest[] = [
    { label: "Add your name and a headline", complete: Boolean(details.name.trim() && details.headline.trim()) },
    { label: "Add a relevant link", complete: getProfileLinks(details.contact).length > 0 },
    { label: "Complete verified learning", complete: lessonsCompleted > 0 },
  ];
  const done = items.filter((item) => item.complete).length;
  return { items, percent: Math.round((done / items.length) * 100) };
}
