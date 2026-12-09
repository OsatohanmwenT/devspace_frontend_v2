import Link from "next/link";
import { Button } from "./button";
import { CompassIcon } from "./icons";

type NoticeProps = {
  title: string;
  text?: string;
  inline?: boolean;
  retry?: () => void;
  href?: string;
  action?: string;
  onAction?: () => void;
};

// Said when something fails to load: the fault is ours and it is being sorted.
const REASSURANCE = "This one’s on us. We’re fixing it.";

// A cloud with a line through it: something didn't come back.
function CloudOffIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.5 18.5h9.2a3.8 3.8 0 0 0 1.6-7.2A6 6 0 0 0 7.6 9.2a4.7 4.7 0 0 0-.1 9.3Z" />
      <path d="m4 4 16 16" />
    </svg>
  );
}

export function PageNotice({ title, text, inline, retry, href, action, onAction }: NoticeProps) {
  const Container = inline ? "section" : "main";
  const Heading = inline ? "h2" : "h1";

  return (
    <Container className={inline ? "py-8" : "grid flex-1 content-center px-5 py-10"}>
      <div className="mx-auto grid w-full max-w-[360px] justify-items-center gap-4 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-[#f0f0ee] text-ink-soft dark:bg-white/[0.06] dark:text-night-soft">
          {retry ? <CloudOffIcon /> : <CompassIcon className="size-6" />}
        </span>
        <div role={retry ? "alert" : "status"} className="grid gap-1.5">
          <Heading className="text-lg font-semibold text-balance text-neutral-800 dark:text-night-ink">{title}</Heading>
          {(text || retry) && <p className="text-sm leading-6 text-pretty text-ink-soft dark:text-night-soft">{text ?? REASSURANCE}</p>}
        </div>
        {href && (
          <Link href={href} className="focus-ring inline-flex min-h-11 items-center rounded-[14px] bg-brand px-5 text-sm font-medium text-white shadow-[0_4px_0_var(--color-brand-deep)] hover:bg-brand-soft">
            {action}
          </Link>
        )}
        {(retry || onAction) && (
          <Button variant={retry ? "neutral" : "primary"} className="min-h-11 px-5 text-sm" onClick={retry ?? onAction}>
            {retry ? "Try again" : action}
          </Button>
        )}
      </div>
    </Container>
  );
}
