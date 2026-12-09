export type Availability = "open_to_work" | "freelance" | "collaborate" | "learning";

export type ProfileContact = {
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  x: string;
  // Phone and email are private until switched on: only the owner sees them
  // unless these are true.
  showEmail: boolean;
  showPhone: boolean;
};

// What a learner writes about themselves, on top of the onboarding answers. An
// empty headline or bio means "let Devspace write it from my progress".
export type ProfileDetails = {
  name: string;
  headline: string;
  bio: string;
  pronouns: string;
  availability: Availability | null;
  contact: ProfileContact;
  bannerTheme: string | null;
  // Up to three earned badge ids pinned beside the name.
  featuredBadges: string[];
};
