// A profile theme is one banner plus the accent colour that echoes it through the
// rest of the page (the avatar fallback, XP bar, section icons and availability
// pill), so a banner never sits on the page by itself. `accent` is an "r g b"
// triplet, which is what the --card-accent variable the theme's accent colour
// reads from expects.
export type BannerTheme = { id: string; label: string; accent: string; background: string };

export const BANNER_THEMES: BannerTheme[] = [
  {
    id: "tide",
    label: "Tide",
    accent: "102 153 236",
    background:
      "repeating-linear-gradient(135deg, rgb(255 255 255 / .09) 0 1px, transparent 1px 10px), radial-gradient(120% 140% at 0% 0%, #3f6fd8 0%, transparent 55%), linear-gradient(120deg, #1d3a7a, #2b5bc4 55%, #6699ec)",
  },
  {
    id: "aurora",
    label: "Aurora",
    accent: "47 199 164",
    background:
      "radial-gradient(60% 120% at 15% 110%, #2fc7a4 0%, transparent 60%), radial-gradient(55% 110% at 70% -10%, #6c5ce7 0%, transparent 60%), radial-gradient(40% 90% at 100% 100%, #1fa2c9 0%, transparent 65%), #13213a",
  },
  {
    id: "ember",
    label: "Ember",
    accent: "242 132 78",
    background:
      "radial-gradient(70% 140% at 100% 0%, #ffb36b 0%, transparent 55%), radial-gradient(60% 120% at 0% 100%, #c2345a 0%, transparent 60%), linear-gradient(110deg, #5b1a2e, #d45a3a)",
  },
  {
    id: "grove",
    label: "Grove",
    accent: "70 185 124",
    background:
      "radial-gradient(circle at 1px 1px, rgb(255 255 255 / .16) 1px, transparent 0) 0 0 / 14px 14px, linear-gradient(115deg, #0f3d2c, #1e7a52 60%, #7fd1a1)",
  },
  {
    id: "orchid",
    label: "Orchid",
    accent: "169 139 245",
    background:
      "radial-gradient(60% 130% at 85% 20%, #f39bd0 0%, transparent 58%), radial-gradient(70% 140% at 10% 90%, #6e56d8 0%, transparent 60%), #2a1d4e",
  },
  {
    id: "sunrise",
    label: "Sunrise",
    accent: "232 169 44",
    background:
      "repeating-radial-gradient(circle at 50% 160%, rgb(255 255 255 / .1) 0 2px, transparent 2px 22px), linear-gradient(180deg, #f7c95c, #e88a3c 60%, #b94f45)",
  },
  {
    id: "graphite",
    label: "Graphite",
    accent: "154 163 178",
    background:
      "linear-gradient(rgb(255 255 255 / .06) 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, rgb(255 255 255 / .06) 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(120deg, #1c1f26, #3a404c)",
  },
];

export const getBannerTheme = (id: string | null) => BANNER_THEMES.find((theme) => theme.id === id) ?? BANNER_THEMES[0];
