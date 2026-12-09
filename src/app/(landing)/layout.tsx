import { LandingShell } from "~/features/landing";

export default function LandingLayout({ children }: LayoutProps<"/">) {
  return <LandingShell>{children}</LandingShell>;
}
