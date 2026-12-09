import { Avatar } from "~/components/ui/avatar";
import { assetUrl } from "~/config/assets";
import { DevyInBottle } from "./devy-in-bottle";

const BUILDER_SEEDS = [
  "builder-1",
  "builder-2",
  "builder-3",
  "builder-4",
  "builder-5",
];

// The blue panel beside the form: Devy in his flask on a lit backdrop, and a
// line of social proof at the bottom. Nothing animates in; once the page is up
// the flask hovers (with Devy and the bubbles moving inside it) and the lights
// drift. The flask leans the same way on every auth page. Hidden on phones,
// where the form comes first.
export function AuthArt() {
  return (
    <aside
      className="relative grid place-items-center overflow-hidden rounded-3xl bg-[linear-gradient(to_bottom,#2a43e6_0%,#2433c7_55%,#1a0f80_100%)] max-[900px]:hidden"
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- illustration */}
      <img
        src={assetUrl("art/auth/background-bubbles.svg")}
        alt=""
        className="absolute inset-0 size-full object-cover motion-safe:animate-auth-glow"
      />
      <span className="relative block w-[min(66%,400px)] motion-safe:animate-auth-float">
        <DevyInBottle className="block w-full -rotate-8" />
      </span>
      <div className="absolute bottom-4 left-4 grid gap-1.5 rounded-2xl border border-white/20 bg-white/14 px-4 py-3.5 text-white backdrop-blur-md">
        <span className="flex -space-x-2">
          {BUILDER_SEEDS.map((seed) => (
            <Avatar
              key={seed}
              seed={seed}
              size="sm"
              className="ring-2 ring-white/70"
            />
          ))}
        </span>
        <strong className="text-sm font-semibold">Join 500+ builders</strong>
        <span className="max-w-[24ch] text-xs leading-snug text-white/80">
          learning, building, and growing with Devspace
        </span>
      </div>
    </aside>
  );
}
