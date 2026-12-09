import type { Metadata } from "next";
import { Contact } from "~/features/landing";

export const metadata: Metadata = { title: "Contact · Devspace" };

export default function Page() {
  return <Contact />;
}
