import type { ComponentProps } from "react";
import { Button } from "~/components/ui/button";
import { ArrowLeftIcon } from "~/components/ui/icons";

// The one obvious, full-width action a Home card ends on: the shared button, in
// the card's own accent colour.
export function CardCta({ children, className = "", ...props }: ComponentProps<"button">) {
  return (
    <Button variant="accent" className={`flex min-h-[44px] w-full items-center justify-center gap-2 text-center font-bold ${className}`} {...props}>
      {children}
      <ArrowLeftIcon className="size-4 rotate-180" />
    </Button>
  );
}
