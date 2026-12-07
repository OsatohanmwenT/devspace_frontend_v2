import type { FillQuestion, Question } from "~/types/lesson";
import type { RowRef } from "~/types/lesson-blocks";

// One answer model for every question type, so blank-filling and checking are
// not reimplemented per surface:
// - a multiple choice is the chosen option's index;
// - a fill is, per blank, the chosen option's index;
// - a sort is, per item, the chosen bucket's index;
// - an ordering is the items' indexes in the chosen order;
// - a table task list is, per task, what was picked;
// - a mistake hunt is the list of flagged cells;
// - a formula is its text;
// - written work is its text, link and the learner's word that it is theirs.
export type BlankAnswer = (number | undefined)[];
// A picked row, column or cell. `rowIndex` is for the screen, `row` for the server.
export type TablePick = { rowIndex?: number; row?: RowRef; column?: string; category?: number };
export type ProofAnswer = { text: string; url: string; attested: boolean };
export type Answer = number | BlankAnswer | (TablePick | undefined)[] | string | ProofAnswer | undefined;

export const isFillQuestion = (question: Question): question is FillQuestion => question.type === "fill" || question.type === "code-fill";

// How many picks a question needs, one per slot: blanks, items to sort, or tasks.
function slots(question: Question) {
  if (isFillQuestion(question)) return question.answers.length;
  if (question.type === "classify") return question.items.length;
  if (question.type === "table-select") return question.tasks.length;
  return 0;
}

export function emptyAnswer(question: Question): Answer {
  if (question.type === "ordering") return question.items.map((_, index) => index);
  if (question.type === "find-issues") return [];
  return slots(question) ? Array(slots(question)).fill(undefined) : undefined;
}

export function isQuestionComplete(question: Question, answer: Answer) {
  // The starting order is an answer too.
  if (question.type === "ordering") return true;
  if (question.type === "formula") return typeof answer === "string" && answer.replace("=", "").trim() !== "";
  if (question.type === "proof") {
    const work = answer as ProofAnswer | undefined;
    return Boolean(work?.attested && (work.text.trim() || work.url.trim()));
  }
  const picks: unknown[] = Array.isArray(answer) ? answer : [];
  if (question.type === "find-issues") return picks.length === question.goalCount;
  if (!slots(question)) return answer !== undefined;
  return picks.length === slots(question) && picks.every((pick) => pick !== undefined);
}

// Fills the first empty blank; returns the answer unchanged when all are taken.
export function fillNextBlank(answer: BlankAnswer, optionIndex: number): BlankAnswer {
  const next = answer.findIndex((blank) => blank === undefined);
  if (next === -1) return answer;
  return answer.map((blank, index) => (index === next ? optionIndex : blank));
}

export function clearBlank(answer: BlankAnswer, blankIndex: number): BlankAnswer {
  return answer.map((blank, index) => (index === blankIndex ? undefined : blank));
}
