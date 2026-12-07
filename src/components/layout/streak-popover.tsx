"use client";

import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { GameIcon } from "~/components/ui/game-icon";
import { CheckIcon } from "~/components/ui/icons";
import { STREAK_MILESTONES } from "~/config/streak-milestones";

import type { ProgressSummary } from "~/types/progress";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

type StreakPopoverProps = {
  summary: ProgressSummary;
  onKeepStreak: () => void;
};

// A streak has one job: bring the learner back today. So this shows only what
// serves that: the count, the week's chain they would be breaking, where today
// stands, and the one thing to do about it. History, records and the reward
// ladder are left out; restores work silently and are mentioned once used.
export function StreakPopover({ summary, onKeepStreak }: StreakPopoverProps) {
  const [now, setNow] = useState(() => new Date());
  const { streakDays, streakAtRisk } = summary;

  // The countdown is only on screen while the streak is at risk.
  useEffect(() => {
    if (!streakAtRisk) return;
    const interval = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(interval);
  }, [streakAtRisk]);

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = today.toDateString();
  const activeToday = summary.lastActiveDate === todayKey;

  // The streak itself implies its days, whether or not each one was recorded.
  const activeDates = new Set(summary.streakActivityDates);
  if (summary.lastActiveDate && streakDays > 0) {
    const date = new Date(summary.lastActiveDate);
    for (
      let index = 0;
      index < Math.min(streakDays, WEEKDAYS.length);
      index += 1
    ) {
      activeDates.add(date.toDateString());
      date.setDate(date.getDate() - 1);
    }
  }
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const week = WEEKDAYS.map((label, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const key = date.toDateString();
    return {
      key,
      label,
      active: activeDates.has(key),
      today: key === todayKey,
      future: date > today,
    };
  });

  const nextMilestone = STREAK_MILESTONES.find(
    (tier) => tier.days > streakDays,
  );
  const daysToNext = nextMilestone ? nextMilestone.days - streakDays : 0;
  const midnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 1,
  ).getTime();
  const minutesLeft = Math.max(
    0,
    Math.floor((midnight - now.getTime()) / 60_000),
  );
  const status = streakAtRisk
    ? `${Math.floor(minutesLeft / 60)}h ${String(minutesLeft % 60).padStart(2, "0")}m left to keep it going`
    : activeToday
      ? "Done for today. See you tomorrow."
      : "One lesson or practice round starts it.";

  return (
    <div
      id="streak-popover"
      role="dialog"
      aria-label="Your streak"
      className="absolute top-[calc(100%+10px)] right-0 z-[6] grid w-[300px] gap-4 rounded-[18px] border border-line bg-white p-5 text-left shadow-[0_8px_24px_rgba(20,20,20,0.10)] max-tab:fixed max-tab:inset-x-4 max-tab:top-[68px] max-tab:w-auto dark:border-night-line dark:bg-night-card dark:shadow-none"
    >
      <div className="flex items-center gap-3">
        <GameIcon name="lightning-bolt" className="size-10 flex-none" />
        <span className="grid">
          <strong className="text-[32px] leading-none font-semibold tracking-[-0.03em] text-neutral-800 tabular-nums dark:text-night-ink">
            {streakDays}
          </strong>
          <span className="text-[13px] font-medium text-ink-soft dark:text-night-soft">
            day streak
          </span>
        </span>
      </div>

      <ol
        className="m-0 grid list-none grid-cols-7 gap-1.5 p-0"
        aria-label="This week"
      >
        {week.map((day) => (
          <li
            key={day.key}
            className="grid justify-items-center gap-1.5"
            aria-label={`${day.key}: ${day.active ? "active" : day.today ? "today, not yet active" : day.future ? "upcoming" : "no activity"}`}
            aria-current={day.today ? "date" : undefined}
          >
            <span
              className={`text-[11px] font-semibold ${day.today ? "text-neutral-800 dark:text-night-ink" : "text-neutral-400 dark:text-neutral-500"}`}
            >
              {day.label}
            </span>
            <span
              className={`grid size-8 place-items-center rounded-full ${
                day.active
                  ? "bg-amber-400 text-amber-950"
                  : day.today
                    ? "border-2 border-dashed border-amber-400"
                    : day.future
                      ? "border border-line dark:border-night-line"
                      : "bg-neutral-100 dark:bg-neutral-800"
              }`}
              aria-hidden="true"
            >
              {day.active && <CheckIcon className="size-3.5" />}
            </span>
          </li>
        ))}
      </ol>

      <div className="grid gap-1 text-[13px]">
        <p
          className={`m-0 font-medium ${streakAtRisk ? "text-red-700 dark:text-red-400" : "text-neutral-800 dark:text-night-ink"}`}
          role="status"
        >
          {status}
        </p>
        {summary.lastStreakProtection && (
          <p className="m-0 text-ink-soft dark:text-night-soft">
            {summary.lastStreakProtection === "shield"
              ? "A Premium shield"
              : "A restore"}{" "}
            covered your last missed day.
          </p>
        )}
        {nextMilestone && streakDays > 0 && (
          <p className="m-0 text-ink-soft dark:text-night-soft">
            Next milestone: {nextMilestone.label.toLowerCase()}, in {daysToNext}{" "}
            {daysToNext === 1 ? "day" : "days"}.
          </p>
        )}
      </div>



      {!activeToday && (
        <Button className="min-h-11 w-full text-[15px]" onClick={onKeepStreak}>
          {streakDays ? "Keep my streak" : "Start my streak"}
        </Button>
      )}
    </div>
  );
}
