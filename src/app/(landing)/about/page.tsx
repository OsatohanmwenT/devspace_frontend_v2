import type { Metadata } from "next";
import { About } from "~/features/landing";

export const metadata: Metadata = { title: "About · Devspace" };

export default function Page() {
  return <About />;
}
