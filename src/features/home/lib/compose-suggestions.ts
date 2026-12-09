import type { HomeCourse } from "~/types/home";

export type SuggestionIcon = "explain" | "quiz" | "next" | "code";

export type Suggestion = {
  id: string;
  icon: SuggestionIcon;
  // "R G B", the card's own colour.
  accent: string;
  label: string;
};

// Starting points for talking to Devy, drawn from what the learner is doing.
// Always four: with no lesson or region left (a finished path), the path's own
// title stands in.
export function buildSuggestions(course: HomeCourse | undefined): Suggestion[] {
  const topic = course?.title ?? "this path";
  return [
    { id: "explain", icon: "explain", accent: "59 130 246", label: `Explain ${course?.nextLessonTitle ?? topic}` },
    { id: "quiz", icon: "quiz", accent: "22 163 74", label: `Quiz me on ${course?.regionTitle ?? topic}` },
    { id: "next", icon: "next", accent: "139 92 246", label: "What should I learn next?" },
    { id: "code", icon: "code", accent: "249 115 22", label: "Help me debug my code" },
  ];
}
