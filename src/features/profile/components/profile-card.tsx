import type { ComponentType, ReactNode, SVGProps } from "react";

export const INK = "text-neutral-800 dark:text-night-ink";
export const MUTED = "text-ink-soft dark:text-night-soft";
export const FAINT = "text-[#767674] dark:text-[#86868a]";
export const HAIRLINE = "border-line dark:border-night-line";
export const SURFACE = "bg-white shadow-[0_1px_3px_rgba(20,20,20,0.06)] dark:bg-night-card dark:shadow-none";
export const QUIET_BUTTON = `focus-ring -my-2 -mr-2 inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold ${MUTED} hover:bg-black/5 hover:text-neutral-800 dark:hover:bg-white/5 dark:hover:text-night-ink`;

type ProfileCardProps = {
  title: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  action?: ReactNode;
  children: ReactNode;
};

// One titled card on the profile page. The icon takes the profile theme's accent.
export function ProfileCard({ title, icon: Icon, action, children }: ProfileCardProps) {
  return (
    <section className={`grid gap-5 rounded-3xl p-7 max-[480px]:p-5 ${SURFACE}`}>
      <div className="flex items-center gap-2.5">
        {Icon && <Icon className="size-[17px] flex-none text-accent" />}
        <h2 className={`m-0 flex-1 text-base font-semibold tracking-[-.01em] ${INK}`}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className={`inline-flex rounded-md bg-[#f4f4f1] px-2.5 py-1.5 text-[13px] font-medium dark:bg-[#262629] ${INK}`}>{children}</span>;
}
