import type { Metadata } from "next";
import { Landing } from "~/features/landing";
import { EntryRedirect } from "~/features/profile";

export const metadata: Metadata = {
  title: "Devspace: learn tech, built around you",
  description:
    "Tell Devy where you want to go. Devspace turns it into a learning path that skips what you know, slows down where you get stuck, and ends in real work you can show.",
};

export default function Page() {
  return (
    <>
      <EntryRedirect />
      <Landing />
    </>
  );
}
