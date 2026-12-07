"use client";

import { MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getHome } from "~/features/home";
import { useLoad } from "~/hooks/use-load";
import { FirstLessonWelcome } from "./first-lesson-welcome";
import { PageNotice } from "~/components/ui/page-notice";
import { PageLoader } from "~/components/ui/spinner";

// Where onboarding lands: the learner's new path and the lesson it starts
// with, as the server reports them. A visitor with no account has nothing to
// start, so they go back to onboarding.
export function FirstLessonView() {
  const router = useRouter();
  const home = useLoad(getHome);
  const data = home.status === "ready" ? home.data : null;
  const needsOnboarding = home.status === "ready" && !home.data;

  useEffect(() => {
    if (needsOnboarding) router.replace("/onboarding");
  }, [needsOnboarding, router]);

  if (home.status === "error") return <PageNotice title="Your first lesson didn’t load" retry={home.retry} />;
  if (!data) return <PageLoader />;

  const course = data.courses[0];

  return (
    <MotionConfig reducedMotion="user">
      <FirstLessonWelcome
        pathTitle={course?.title ?? "your path"}
        lessonTitle={course?.nextLessonTitle ?? "your first lesson"}
        onBegin={() => router.push(course?.nextLessonId ? `/lesson/${course.nextLessonId}` : "/home")}
      />
    </MotionConfig>
  );
}
