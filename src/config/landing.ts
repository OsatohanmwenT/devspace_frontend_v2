/* Facts the legal and contact pages need. Anything null renders as a visible "[to confirm]" on those pages and is
   left out of the footer, so nothing is invented. Fill these in, then have a lawyer review the legal pages. */

/* Where the landing page's "Get started" and "Log in" buttons go. There is no sign-in yet, so both start onboarding. */
export const APP_URL = "/onboarding";

export const company = {
  product: "Devspace",
  legalName: null as string | null, // the registered entity, e.g. "Devspace Technologies Ltd"
  registration: null as string | null, // e.g. "RC 1234567"
  address: null as string | null,
  contactEmail: null as string | null, // a monitored inbox
  privacyEmail: null as string | null,
  llmProvider: null as string | null, // who processes Devy's chat messages
  lastUpdated: "9 December 2026",
};

/* Only links with a real URL are shown in the footer. */
export const social: Array<{ label: string; href: string | null }> = [
  { label: "LinkedIn", href: null },
  { label: "X", href: null },
  { label: "Instagram", href: null },
  { label: "YouTube", href: null },
];

/* The landing page stores nothing beyond what it needs (the chosen sign-in mode). Turn this on only when
   non-essential storage such as analytics is added: it shows the consent banner and the footer's cookie link. */
export const consentRequired = false;
