import type { ReactNode } from "react";
import { assetUrl } from "~/config/assets";
import { AuthArt } from "./auth-art";

type AuthShellProps = {
  title: string;
  intro: ReactNode;
  children: ReactNode;
};

// The frame every auth page shares: the blue illustration panel on the left,
// and on the right the logo, a heading, a short line and whatever the page asks.
export function AuthShell({ title, intro, children }: AuthShellProps) {
  return (
    <>
      <main className="grid min-h-dvh grid-cols-2 gap-4 bg-canvas p-3 max-[900px]:grid-cols-1 max-[900px]:p-0 dark:bg-night">
        <AuthArt />
        <section className="flex items-center justify-center px-6 py-10 max-tab:px-5">
          <div className="grid w-full max-w-[474px] gap-8">
            <div className="grid gap-5">
              {/* The mark is the first stretch of the wordmark image. */}
              <span className="block h-9 w-[59px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
                <img
                  className="h-9 w-[243px] max-w-none"
                  src={assetUrl("logo.svg")}
                  alt="Devspace"
                />
              </span>
              <div className="grid gap-3">
                <h1 className="m-0 text-[clamp(32px,3.6vw,44px)] leading-[1.05] font-bold tracking-[-0.035em] text-[#10004a] dark:text-night-ink">
                  {title}
                </h1>
                <p className="m-0 max-w-[34ch] text-base leading-normal text-ink-soft dark:text-night-soft">
                  {intro}
                </p>
              </div>
            </div>
            {children}
          </div>
        </section>
      </main>
    </>
  );
}
