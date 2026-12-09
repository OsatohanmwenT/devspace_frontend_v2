"use client";

import { PageNotice } from "~/components/ui/page-notice";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useLoad } from "~/hooks/use-load";
import { useToast } from "~/providers/toast-provider";
import { getPaths, startPath, type ExplorePath, type PathsData } from "../api/paths-api";
import { ExplorePathCard } from "./explore-path-card";
import { PathProgressCard } from "./path-progress-card";
import { PageLoader } from "~/components/ui/spinner";

const CATEGORY_ORDER = ["Development", "Data & AI", "Cloud & Security", "Design & Product", "Business & Marketing", "Content & Media"];

const matchesQuery = (path: ExplorePath, query: string) =>
  !query || [path.title, path.description, ...path.tools].join(" ").toLowerCase().includes(query);

function PathsContent({ data }: { data: PathsData }) {
  const router = useRouter();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const { path, progress } = data;
  const nextLesson = progress.currentLesson?.title;

  const visiblePaths = useMemo(() => {
    const term = query.trim().toLowerCase();
    return data.explorePaths.filter((candidate) => matchesQuery(candidate, term));
  }, [data.explorePaths, query]);

  // Recommended paths lead (also listed under their own category), then one
  // group per category. While searching, only the matches are shown, ungrouped
  // by recommendation, so nothing appears twice.
  const groups = useMemo(() => {
    const recommended = query.trim() ? [] : visiblePaths.filter((candidate) => candidate.recommended);
    const byCategory = CATEGORY_ORDER.map((category) => ({ title: category, paths: visiblePaths.filter((candidate) => candidate.category === category) }));
    return [{ title: "Recommended for you", paths: recommended }, ...byCategory].filter((group) => group.paths.length > 0);
  }, [visiblePaths, query]);

  // Picking a path starts it, with an Undo in case the learner was only looking.
  const activate = async (id: string, title: string) => {
    const previous = await startPath(id);
    toast(`Now learning ${title}`, previous ? { label: "Undo", onClick: () => startPath(previous) } : undefined);
    router.push(`/paths/${id}`);
  };

  return (
    <main className="mx-auto w-[min(100%,1320px)] px-[22px] pt-8 pb-[72px] max-[900px]:px-[18px] max-tab:pt-6 max-tab:pb-10">
      <section className="grid gap-6 max-[720px]:gap-5" aria-label="Learning paths">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[26px] font-medium text-neutral-800 dark:text-night-ink">Paths</h1>
          <Link
            href="/paths/custom"
            className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-dashed border-[#4169e1]/70 px-4 text-sm font-semibold text-[#3157c8] hover:bg-[#4169e1]/10 max-tab:w-full dark:text-[#9bb8ff]"
          >
            <span aria-hidden="true" className="text-xl leading-none">+</span>
            Create my own path
          </Link>
        </header>

        <section className="grid gap-3" aria-label="Your progress">
          <div className="grid gap-3">
            <PathProgressCard
              title={path.title}
              subtitle={nextLesson ? `Next: ${nextLesson}` : "All lessons complete"}
              progress={progress.percent}
              actionLabel="Continue"
              onOpen={() => router.push(`/paths/${path.id}`)}
            />
            {data.pausedCustomPaths.map((paused) => (
              <PathProgressCard
                key={paused.id}
                title={paused.title}
                subtitle={`Building: ${paused.project}`}
                badge="Custom"
                actionLabel="Resume"
                onOpen={() => activate(paused.id, paused.title)}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-5 pt-3" aria-labelledby="explore-paths-title">
          <div className="flex items-center justify-between gap-4 max-tab:flex-col max-tab:items-stretch">
            <h2 id="explore-paths-title" className="text-[22px] font-medium text-neutral-800 dark:text-night-ink">
              {groups[0]?.title ?? (query.trim() ? "Search results" : "Explore paths")}
            </h2>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search paths"
              aria-label="Search paths"
              className="h-10 w-[280px] rounded-xl border border-[#d4d4d4] bg-white px-4 text-[13px] text-neutral-800 outline-none placeholder:text-[#737371] focus:border-[#4169e1] focus:ring-2 focus:ring-[#4169e1]/30 max-tab:w-full dark:border-[#4a4a4a] dark:bg-[#252525] dark:text-night-ink dark:placeholder:text-[#89898e]"
            />
          </div>
          {groups.map((group, index) => (
            <section key={group.title} className="grid gap-5 [&+section]:mt-6" aria-label={group.title}>
              {index > 0 && <h2 className="text-[22px] font-medium text-neutral-800 dark:text-night-ink">{group.title}</h2>}
              <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-tab:grid-cols-1">
                {group.paths.map((candidate) => (
                  <ExplorePathCard key={candidate.id} path={candidate} featured={group.title === "Recommended for you"} onSelect={() => router.push(`/paths/${candidate.id}`)} />
                ))}
              </div>
            </section>
          ))}
          {groups.length === 0 && (query.trim() ? (
            <PageNotice inline title="No matching paths" text="Try a skill or tool, like Python or SQL." action="Clear search" onAction={() => setQuery("")} />
          ) : (
            <PageNotice inline title="No paths to browse yet" text="Tell Devy what you want to learn and build your own path." href="/paths/custom" action="Create a path" />
          ))}
        </section>

      </section>
    </main>
  );
}

export function PathsView() {
  const paths = useLoad(getPaths);
  if (paths.status === "loading") return <PageLoader />;
  if (paths.status === "error") return <PageNotice title="We couldn’t load your paths" retry={paths.retry} />;
  if (!paths.data) return <PageNotice title="Let’s find your first path" text="Tell us what you’d like to learn." href="/onboarding" action="Get started" />;
  return <PathsContent data={paths.data} />;
}
