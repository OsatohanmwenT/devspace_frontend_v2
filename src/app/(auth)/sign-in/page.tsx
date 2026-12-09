import type { Metadata } from "next";
import { AuthView } from "~/features/auth";

export const metadata: Metadata = { title: "Welcome back · DevSpace" };

export default function Page() {
  return <AuthView mode="sign-in" />;
}
