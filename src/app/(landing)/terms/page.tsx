import type { Metadata } from "next";
import { Terms } from "~/features/landing";

export const metadata: Metadata = { title: "Terms of use · Devspace" };

export default function Page() {
  return <Terms />;
}
