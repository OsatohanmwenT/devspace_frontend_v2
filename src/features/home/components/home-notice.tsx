import type { ReactNode } from "react";

// A short message in place of Home when there is nothing to show yet.
export function HomeNotice({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="grid min-h-[60dvh] place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-3">
        <h1 className="m-0 text-2xl font-semibold text-neutral-800 dark:text-night-ink">{title}</h1>
        <p className="m-0 text-[15px] text-[#777] dark:text-[#b2b2b6]">{text}</p>
        {children}
      </div>
    </main>
  );
}
