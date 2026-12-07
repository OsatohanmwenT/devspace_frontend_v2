import { readDb, writeDb } from "~/mocks/mock-db";
import { CAPABILITIES_QUERY } from "~/config/player";
import { apiRequest } from "~/lib/api/api-client";
import { isApiError } from "~/lib/api/api-error";
import type { Quest } from "~/types/home";
import type { Lesson, LessonReward } from "~/types/lesson";
import type { Attempt, Progress, StepLesson } from "../backend-types";
import { nextAttemptKey, type AttemptKey } from "../lib/attempt-key";
import type { Answer } from "../lib/question-state";
import { mapLesson, type Interactions } from "../lib/map-lesson";
import { startIndex } from "../lib/start-index";
import { toSubmission } from "../lib/submission";

// The server grades answers, keeps progress and pays rewards. This file is the
// only place the lesson screen talks to it.

type Standing = { stats: { xp: number; streakDays: number; streakActivityDates: string[] }; quests: Quest[] };

// XP and streak are credited by a worker a moment after the last step, so look
// for them a few times, then give up quietly.
const REWARD_CHECKS = 3;
const REWARD_WAIT_MS = 1500;
const NO_REWARD: LessonReward = { xpEarned: 0, streak: null, quests: null };
// A formula is worked out by a worker, usually within seconds: wait for it a
// little while before calling it still pending.
const GRADE_CHECKS = 6;
const GRADE_WAIT_MS = 1500;

const readStanding = () => apiRequest<Standing>("learners/me/home");

// What finishing the lesson paid, worked out from the learner's standing
// before and after. The browser never decides a reward.
function toReward(before: Standing, after: Standing): LessonReward {
  const questMoved = after.quests.some((quest, index) => quest.current > (before.quests[index]?.current ?? 0));
  return {
    xpEarned: after.stats.xp - before.stats.xp,
    streak:
      after.stats.streakDays > before.stats.streakDays
        ? { before: before.stats.streakDays, after: after.stats.streakDays, dates: after.stats.streakActivityDates }
        : null,
    quests: questMoved ? { before: before.quests, after: after.quests } : null,
  };
}

// Sends one answer to be graded. Retrying an uncertain identical request must
// reuse its idempotency key; a changed answer gets a new key.
const submitAttempt = (progress: Progress, interactionId: string, submission: unknown, idempotencyKey: string) =>
  apiRequest<Attempt>(`interactions/${encodeURIComponent(interactionId)}/attempts`, {
    method: "POST",
    headers: { "idempotency-key": idempotencyKey },
    body: { tile_version_id: progress.tile_version_id, content_hash: progress.content_hash, submission },
  });

// Marks a step done. Steps must be acknowledged in order; a step with a
// question passes the graded attempt as `{ interactionId: attemptId }`. The
// answer is the new server state, which is the only source of progress.
const acknowledgeStep = (progress: Progress, stepId: string, attempts: Record<string, string> = {}) =>
  apiRequest<Progress>(`progress/${encodeURIComponent(progress.tile_id)}/steps/${encodeURIComponent(stepId)}`, {
    method: "POST",
    body: { tile_version_id: progress.tile_version_id, content_hash: progress.content_hash, attempts },
  });

// What the lesson screen does while a lesson is played.
export type LessonPlay = {
  // Whether the server says this answer is right, or null while it is still
  // being checked (a formula) or reviewed (written work). Throws if it can't grade it.
  grade: (questionId: string, answer: Answer) => Promise<boolean | null>;
  // Records a finished step. Steps already recorded are not sent again.
  completeStep: (stepId: string) => Promise<void>;
  // What the finished lesson paid. Call once, after the last step.
  finish: () => Promise<LessonReward>;
};

export type PlayableLesson = {
  lesson: Lesson;
  // The server's step to resume at.
  resumeStepId: string;
  play: LessonPlay;
};

function createPlay(initial: Progress, payload: StepLesson, interactions: Interactions, resumeIndex: number, before: Standing | null): LessonPlay {
  let progress = initial;
  const replay = Boolean(initial.completed_at);
  const recorded = new Set(payload.steps.slice(0, resumeIndex).map((step) => step.step_id));
  const keys: Record<string, AttemptKey> = {};
  const correctAttempts: Record<string, string> = {};

  return {
    async grade(questionId, answer) {
      const interaction = interactions[questionId];
      const submission = toSubmission(interaction, answer);
      keys[questionId] = nextAttemptKey(keys[questionId] ?? null, [JSON.stringify(submission)]);

      // Sending the same answer again with its key reads where it has got to.
      let attempt = await submitAttempt(progress, interaction.interactionId, submission, keys[questionId].key);
      for (let check = 0; interaction.type === "formula_entry" && attempt.status === "pending" && check < GRADE_CHECKS; check++) {
        await new Promise((resolve) => setTimeout(resolve, GRADE_WAIT_MS));
        attempt = await apiRequest<Attempt>(`attempts/${encodeURIComponent(attempt.attempt_id)}`);
      }
      if (attempt.status === "pending") return null;
      if (attempt.correct === null) throw new Error("The answer could not be graded");
      if (attempt.correct) correctAttempts[questionId] = attempt.attempt_id;
      return attempt.correct;
    },

    async completeStep(stepId) {
      const step = payload.steps.find((candidate) => candidate.step_id === stepId);
      if (!step?.required || recorded.has(stepId)) return;

      const { interaction } = step;
      progress = await acknowledgeStep(progress, stepId, interaction ? { [interaction.interaction_id]: correctAttempts[stepId] } : {});
      recorded.add(stepId);
      // The roadmap still reads local progress. Mirror only server-confirmed completions.
      if (progress.completed_at) {
        const db = readDb();
        const completedLessons = { ...db.progress?.completedLessons, [progress.tile_id]: { completedAt: progress.completed_at } };
        writeDb({ ...db, progress: { ...db.progress, completedLessons } });
      }
    },

    async finish() {
      if (replay || !before) return NO_REWARD;
      for (let check = 0; check < REWARD_CHECKS; check++) {
        if (check > 0) await new Promise((resolve) => setTimeout(resolve, REWARD_WAIT_MS));
        const after = await readStanding().catch(() => null);
        if (after && after.stats.xp > before.stats.xp) return toReward(before, after);
      }
      return NO_REWARD;
    },
  };
}

// Starts (or resumes) the lesson. The server pins the version and hash, so a
// lesson republished mid-way never changes under the learner. Resolves to null
// for a lesson that is not published or that this player cannot show.
export async function getLesson(tileId: string): Promise<PlayableLesson | null> {
  const id = encodeURIComponent(tileId);
  try {
    const progress = await apiRequest<Progress>(`progress/${id}/start`, { method: "POST" });
    const [{ payload }, before] = await Promise.all([
      apiRequest<{ payload: StepLesson }>(`tiles/${id}/lesson?tile_version_id=${progress.tile_version_id}&capabilities=${CAPABILITIES_QUERY}`),
      readStanding().catch(() => null),
    ]);

    const { lesson, interactions } = mapLesson(tileId, payload);
    const resumeIndex = startIndex(payload.steps, progress);
    return { lesson, resumeStepId: payload.steps[resumeIndex]?.step_id ?? "", play: createPlay(progress, payload, interactions, resumeIndex, before) };
  } catch (error) {
    if (isApiError(error, "UNSUPPORTED_CAPABILITIES") || (isApiError(error) && error.status === 404)) return null;
    throw error;
  }
}
