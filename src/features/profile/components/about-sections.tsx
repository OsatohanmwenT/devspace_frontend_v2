import { BookOpenIcon, InfoIcon, SparkleIcon } from "~/components/ui/icons";
import type { ProfilePageData } from "../api/profile-page-api";
import { Chip, FAINT, INK, MUTED, ProfileCard } from "./profile-card";

type Answers = {
  motivation: string | null;
  experience: string | null;
  interests: string[];
  needs: string[];
  startingPoint: string | null;
  stack: string | null;
};

const BODY = "m-0 max-w-[68ch] text-sm leading-[1.75] text-neutral-600 dark:text-[#b2b2b6]";

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.35-9.5-8.5C.5 8 2 4.5 5.5 4.5 8 4.5 9.5 6 12 8.5c2.5-2.5 4-4 6.5-4 3.5 0 5 3.5 3 7-2.5 4.15-9.5 8.5-9.5 8.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// What Devspace writes about a learner who has not written their own bio:
// built from the questionnaire and real progress, so it stays current.
export function generateAbout({ motivation, experience }: Answers, path: ProfilePageData["path"], dailyMinutes: number) {
  return [
    motivation && `${motivation}.`,
    experience && `Starting level: ${experience.charAt(0).toUpperCase()}${experience.slice(1)}.`,
    `Currently focusing on the “${path.title}” learning track.`,
    `Dedicated to ${dailyMinutes} minutes of daily practice.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function AboutSection({ about, written }: { about: string; written: boolean }) {
  return (
    <ProfileCard title="About" icon={InfoIcon}>
      <p className={BODY}>{about}</p>
      {!written && (
        <span className={`inline-flex items-center gap-1.5 text-xs ${FAINT}`}>
          <SparkleIcon className="size-3.5 text-accent" /> Written by Devspace from your progress
        </span>
      )}
    </ProfileCard>
  );
}

export function SkillsSection({ skills }: { skills: string[] }) {
  if (skills.length === 0) return null;
  return (
    <ProfileCard title="Skills and competencies" icon={LayersIcon}>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Chip key={skill}>{skill}</Chip>
        ))}
      </div>
    </ProfileCard>
  );
}

type PathSectionProps = { path: ProfilePageData["path"]; startedYear: number | null; answers: Answers };

export function PathSection({ path, startedYear, answers }: PathSectionProps) {
  const frameworkNote = answers.stack ? `Framework focus: ${answers.stack}.` : null;

  return (
    <ProfileCard title="Learning path and curriculum" icon={BookOpenIcon}>
      <div className="grid grid-cols-[124px_minmax(0,1fr)] gap-6 max-[620px]:grid-cols-1 max-[620px]:gap-1.5">
        <span className={`text-[13px] font-medium leading-normal max-[620px]:order-2 ${MUTED}`}>{startedYear ? `${startedYear} – Present` : "Present"}</span>
        <div className="grid gap-1.5">
          <h3 className={`m-0 text-[15px] font-semibold tracking-[-.01em] ${INK}`}>{path.title}</h3>
          <p className={`m-0 text-[13px] ${MUTED}`}>Devspace · {path.level}</p>
          <p className={`m-0 text-xs tabular-nums ${FAINT}`}>
            {path.lessonsCompleted} of {path.lessonsTotal} modules · {path.milestonesTotal} milestone{path.milestonesTotal === 1 ? "" : "s"} in the path
          </p>
          {answers.startingPoint && <p className={`${BODY} pt-2`}>Placed at {answers.startingPoint}.</p>}
          {frameworkNote && <p className={BODY}>{frameworkNote}</p>}
        </div>
      </div>
    </ProfileCard>
  );
}

function Group({ title, labels }: { title: string; labels: string[] }) {
  if (labels.length === 0) return null;
  return (
    <div className="grid gap-2.5">
      <span className={`text-xs font-semibold tracking-[.08em] uppercase ${MUTED}`}>{title}</span>
      <div className="flex flex-wrap gap-2">
        {labels.map((label) => (
          <Chip key={label}>{label}</Chip>
        ))}
      </div>
    </div>
  );
}

export function FocusSection({ interests, needs }: { interests: string[]; needs: string[] }) {
  if (interests.length === 0 && needs.length === 0) return null;
  return (
    <ProfileCard title="Focus areas and interests" icon={HeartIcon}>
      <div className="grid gap-5">
        <Group title="Domains" labels={interests} />
        <Group title="Focused on" labels={needs} />
      </div>
    </ProfileCard>
  );
}
