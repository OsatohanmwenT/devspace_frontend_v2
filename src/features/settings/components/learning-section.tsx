"use client";

import { useState } from "react";
import { useToast } from "~/providers/toast-provider";
import type { Profile } from "~/types/profile";
import { saveDailyMinutes } from "../api/settings-api";
import { DAILY_GOALS, DEFAULT_GOAL_MINUTES, type DailyGoal } from "../data/daily-goals";
import { SettingsSection } from "./settings-section";

// The goal is part of the onboarding profile, so without one there is nothing to change.
export function LearningSection({ profile }: { profile: Profile | null }) {
  const toast = useToast();
  const [minutes, setMinutes] = useState(profile?.dailyMinutes ?? DEFAULT_GOAL_MINUTES);

  const select = async (goal: DailyGoal) => {
    if (!profile || goal.minutes === minutes) return;
    const previous = minutes;
    setMinutes(goal.minutes);
    try {
      await saveDailyMinutes(profile, goal.minutes);
      toast(`Daily goal set to ${goal.label}`);
    } catch {
      setMinutes(previous);
      toast("Couldn’t save your goal. Try again.");
    }
  };

  return (
    <SettingsSection id="learning" title="Learning" description="Set your daily XP goal to shape your streak pace.">
      <div className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1" role="group" aria-label="Daily goal">
        {DAILY_GOALS.map((goal) => {
          const active = goal.minutes === minutes;
          return (
            <button
              key={goal.id}
              type="button"
              aria-pressed={active}
              disabled={!profile}
              onClick={() => select(goal)}
              className={`focus-ring grid gap-1 rounded-2xl border px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                active ? "border-[#6699ec] bg-[#eff4ff] dark:bg-[#211f30]" : "border-line hover:border-neutral-400 dark:border-night-line dark:hover:border-[#5a5a60]"
              }`}
            >
              <strong className="text-[15px] font-medium text-neutral-800 dark:text-night-ink">{goal.label}</strong>
              <span className="text-[13px] text-ink-soft dark:text-night-soft">
                {goal.minutes} min / day · {goal.xp} XP
              </span>
            </button>
          );
        })}
      </div>
      {!profile && <p className="m-0 text-[13px] text-ink-soft dark:text-night-soft">Finish setting up your account to choose a daily goal.</p>}
    </SettingsSection>
  );
}
