"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { describeProfile } from "~/features/onboarding";
import { useLoad } from "~/hooks/use-load";
import { useToast } from "~/providers/toast-provider";
import { getProfilePage, saveProfileDetails, type ProfilePageData } from "../api/profile-page-api";
import { getBannerTheme } from "../data/banner-themes";
import { getBadges, getFeaturedBadges, toggleFeaturedBadge } from "../lib/badges";
import { formatLongMonth } from "../lib/format-date";
import { getLevel } from "../lib/level";
import { getProfileLinks, getProfileQuests } from "../lib/profile-links";
import { AboutSection, FocusSection, generateAbout, PathSection, SkillsSection } from "./about-sections";
import { BadgesCard } from "./badges-card";
import { BadgesDrawer } from "./badges-drawer";
import { ExperienceSection, MilestonesSection } from "./experience-sections";
import { ProfileHero } from "./profile-hero";
import { ContactCard, NextMilestoneCard, QuestsCard, StandingCard } from "./profile-side-cards";
import { PageLoader } from "~/components/ui/spinner";

function ProfileContent({ data }: { data: ProfilePageData }) {
  const toast = useToast();
  const [details, setDetails] = useState(data.details);
  const [badgesOpen, setBadgesOpen] = useState(false);

  const { profile, path } = data;
  const answers = describeProfile(profile);
  const theme = getBannerTheme(details.bannerTheme);
  const level = getLevel(data.xp);
  const links = getProfileLinks(details.contact);
  const quests = getProfileQuests(details, path.lessonsCompleted);
  const badges = getBadges({ ...data.badgeStats, profileComplete: quests.percent === 100, linkCount: links.length });
  const earned = badges.filter((badge) => badge.earned);
  const startedYear = profile.completedAt ? new Date(profile.completedAt).getFullYear() : null;

  const about = details.bio.trim() || generateAbout(answers, path, profile.dailyMinutes);
  const stats = [
    { label: "Modules", value: path.lessonsCompleted },
    { label: "Milestones", value: data.milestones.length },
    { label: "Badges", value: earned.length },
    { label: "Best streak", value: `${Math.max(data.longestStreak, data.streakDays)}d` },
  ];

  const togglePin = async (id: string) => {
    const previous = details;
    const featuredBadges = toggleFeaturedBadge(details.featuredBadges, id);
    setDetails({ ...details, featuredBadges });
    try {
      await saveProfileDetails({ featuredBadges });
    } catch {
      setDetails(previous);
      toast("Couldn’t save that. Try again.");
    }
  };

  return (
    <main className="mx-auto grid w-[min(100%,1160px)] gap-5 px-[22px] pt-8 pb-16 max-[900px]:px-[18px] max-tab:pt-6" aria-label="Profile" style={{ "--card-accent": theme.accent } as CSSProperties}>
      <div className="grid grid-cols-[minmax(0,1fr)_320px] items-start gap-5 max-[900px]:grid-cols-1">
        <div className="grid gap-5">
          <ProfileHero
            details={details}
            theme={theme}
            headline={details.headline.trim() || answers.role}
            branch={answers.branch}
            joined={formatLongMonth(profile.completedAt)}
            dailyMinutes={profile.dailyMinutes}
            level={level}
            xp={data.xp}
            stats={stats}
            featuredBadges={getFeaturedBadges(badges, details.featuredBadges)}
            links={links}
            onOpenBadges={() => setBadgesOpen(true)}
          />
          <AboutSection about={about} written={Boolean(details.bio.trim())} />
          <ExperienceSection regions={data.regions} pathTitle={path.title} />
          <MilestonesSection milestones={data.milestones} />
          <SkillsSection skills={path.tools} />
          <PathSection path={path} startedYear={startedYear} answers={answers} />
          <FocusSection interests={answers.interests} needs={answers.needs} />
        </div>

        <aside className="grid gap-5">
          <BadgesCard badges={badges} onOpen={() => setBadgesOpen(true)} />
          <ContactCard contact={details.contact} links={links} />
          <StandingCard league={data.league} seasonCoins={data.seasonCoins} />
          <QuestsCard items={quests.items} percent={quests.percent} />
          {data.nextMilestone && <NextMilestoneCard milestone={data.nextMilestone} />}
        </aside>
      </div>

      {badgesOpen && <BadgesDrawer badges={badges} pinnedIds={details.featuredBadges} onTogglePin={togglePin} onClose={() => setBadgesOpen(false)} />}
    </main>
  );
}

export function ProfileView() {
  const result = useLoad(getProfilePage);

  if (result.status === "loading") return <PageLoader />;
  if (result.status === "error" || !result.data) {
    return (
      <main className="mx-auto grid min-h-[60vh] max-w-[700px] content-center gap-2 px-5 text-neutral-800 dark:text-night-ink">
        <h1 className="text-2xl font-semibold">No profile yet</h1>
        <p className="text-ink-soft dark:text-night-soft">Finish setting up your account and your profile will appear here.</p>
      </main>
    );
  }
  return <ProfileContent data={result.data} />;
}
