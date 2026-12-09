import type { Metadata } from "next";
import { AuthView } from "~/features/auth";

export const metadata: Metadata = { title: "Create your account · DevSpace" };

export default function Page() {
  return <AuthView mode="sign-up" />;
}
