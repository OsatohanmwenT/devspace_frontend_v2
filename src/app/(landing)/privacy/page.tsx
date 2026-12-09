import type { Metadata } from "next";
import { Privacy } from "~/features/landing";

export const metadata: Metadata = { title: "Privacy · Devspace" };

export default function Page() {
  return <Privacy />;
}
