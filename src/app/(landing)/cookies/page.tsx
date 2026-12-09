import type { Metadata } from "next";
import { Cookies } from "~/features/landing";

export const metadata: Metadata = { title: "Cookies and storage · Devspace" };

export default function Page() {
  return <Cookies />;
}
