import type { Profile } from "~/types/profile";
import { BRANCHES } from "../data/branches";
import { experienceOptions, immediateNeedOptions, motivationOptions, projectInterestOptions } from "../data/questions";
import { stackOptions } from "../data/stacks";
import { startingPointOptions } from "../data/starting-points";
import type { Option } from "../types";
import { getRoleLabelByValue } from "./role-label";

const labelOf = (options: readonly Option[], value: string | null) => options.find((option) => option.value === value)?.label ?? null;
const labelsOf = (options: readonly Option[], values: string[]) => values.map((value) => labelOf(options, value)).filter((label): label is string => Boolean(label));

// Each role ladders through its own starting points; two roles pick the ladder by stack.
function startingPointKey(profile: Profile) {
  if (profile.role === "frontend_developer") return `frontend_developer_${profile.stack ?? "foundations"}`;
  if (profile.role === "backend_developer") return `backend_developer_${profile.stack ?? "node"}`;
  return profile.role ?? "";
}

// The questionnaire answers as words: what the profile page says about a learner
// who has not written anything about themselves yet.
export function describeProfile(profile: Profile) {
  const stack = Object.values(stackOptions).flat();
  return {
    role: getRoleLabelByValue(profile.role),
    branch: labelOf(BRANCHES, profile.branch),
    motivation: labelOf(motivationOptions, profile.motivation),
    experience: labelOf(experienceOptions, profile.experience),
    interests: labelsOf(projectInterestOptions, profile.projectInterest),
    needs: labelsOf(immediateNeedOptions, profile.immediateNeed),
    startingPoint: labelOf(startingPointOptions[startingPointKey(profile)] ?? [], profile.startingPoint),
    stack: labelOf(stack, profile.stack),
  };
}
