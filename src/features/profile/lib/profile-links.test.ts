import { describe, expect, it } from "vitest";
import type { ProfileDetails } from "~/types/profile-details";
import { getDisplayUrl, getProfileLinks, getProfileQuests } from "./profile-links";

const EMPTY_PROFILE_DETAILS: ProfileDetails = {
  name: "",
  headline: "",
  bio: "",
  pronouns: "",
  availability: null,
  contact: { email: "", phone: "", location: "", website: "", github: "", linkedin: "", x: "", showEmail: false, showPhone: false },
  bannerTheme: null,
  featuredBadges: [],
};

const contact = (fields: Partial<ProfileDetails["contact"]>) => ({ ...EMPTY_PROFILE_DETAILS.contact, ...fields });

describe("getProfileLinks", () => {
  it("turns bare handles and @handles into profile URLs", () => {
    const links = getProfileLinks(contact({ github: "ada", x: "@ada" }));
    expect(links.map((link) => link.url)).toEqual(["https://github.com/ada", "https://x.com/ada"]);
  });

  it("keeps a full URL as typed and strips a pasted host from a handle", () => {
    const links = getProfileLinks(contact({ linkedin: "linkedin.com/in/ada/", github: "https://github.com/ada" }));
    expect(links.map((link) => link.url)).toEqual(["https://github.com/ada", "https://www.linkedin.com/in/ada"]);
  });

  it("adds a scheme to a website and ignores one that is not a domain", () => {
    expect(getProfileLinks(contact({ website: "ada.dev" }))[0].url).toBe("https://ada.dev");
    expect(getProfileLinks(contact({ website: "not a site" }))).toEqual([]);
  });

  it("ignores handles with characters a username cannot have", () => {
    expect(getProfileLinks(contact({ github: "a b!" }))).toEqual([]);
  });
});

describe("getDisplayUrl", () => {
  it("drops the scheme, www and trailing slash", () => {
    expect(getDisplayUrl("https://www.ada.dev/")).toBe("ada.dev");
  });
});

describe("getProfileQuests", () => {
  it("starts with nothing done and reaches 100% when everything is", () => {
    expect(getProfileQuests(EMPTY_PROFILE_DETAILS, 0).percent).toBe(0);
    const full = { ...EMPTY_PROFILE_DETAILS, name: "Ada", headline: "Engineer", contact: contact({ github: "ada" }) };
    expect(getProfileQuests(full, 3).percent).toBe(100);
  });
});
