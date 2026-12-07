import { DevyMood } from "~/components/devy";
import { RichText } from "~/components/ui/rich-text";
import type { Question } from "~/types/lesson";
import { isFillQuestion, type Answer, type BlankAnswer, type ProofAnswer, type TablePick } from "../lib/question-state";
import { ClassifyQuestionView } from "./classify-question";
import { FillQuestionView } from "./fill-question";
import { MultipleChoice } from "./multiple-choice";
import { OrderingQuestionView } from "./ordering-question";
import { FindIssuesView, TableSelectView } from "./table-questions";
import { FormulaQuestionView, ProofQuestionView } from "./work-questions";

function AskDevyButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="focus-ring min-h-9 flex-none rounded-lg border border-[#e5e5e5] px-3.5 text-sm font-semibold text-neutral-800 hover:border-[#6699ec] hover:bg-[#fafafa] dark:border-[#5c5c60] dark:text-night-ink dark:hover:bg-[#303030]"
      onClick={onClick}
    >
      Ask Devy
    </button>
  );
}

type LessonQuestionProps = {
  question: Question;
  answer: Answer;
  checked: boolean;
  // The last answer was wrong: a nudge to try again, never the reveal.
  retrying: boolean;
  // Sent and not graded yet.
  pending?: boolean;
  // Where the question's table is fetched from.
  assetPath?: string;
  onAnswer: (answer: Answer) => void;
  onAskDevy: () => void;
};

export function LessonQuestion({ question, answer, checked, retrying, pending, assetPath, onAnswer, onAskDevy }: LessonQuestionProps) {
  return (
    <section className="grid w-full max-w-[720px] gap-8">
      <h1 className="m-0 text-[19px] font-semibold text-neutral-800 dark:text-night-ink">
        <RichText content={question.prompt} />
      </h1>

      {question.type === "formula" ? (
        <FormulaQuestionView question={question} answer={answer as string | undefined} locked={checked || Boolean(pending)} assetPath={assetPath} onAnswer={onAnswer} />
      ) : question.type === "proof" ? (
        <ProofQuestionView question={question} answer={answer as ProofAnswer | undefined} locked={checked || Boolean(pending)} onAnswer={onAnswer} />
      ) : question.type === "ordering" ? (
        <OrderingQuestionView question={question} answer={answer as number[] | undefined} checked={checked} onAnswer={onAnswer} />
      ) : question.type === "table-select" ? (
        <TableSelectView question={question} answer={answer as (TablePick | undefined)[] | undefined} checked={checked} assetPath={assetPath} onAnswer={onAnswer} />
      ) : question.type === "find-issues" ? (
        <FindIssuesView question={question} answer={answer as TablePick[] | undefined} checked={checked} assetPath={assetPath} onAnswer={onAnswer} />
      ) : question.type === "classify" ? (
        <ClassifyQuestionView question={question} answer={answer as BlankAnswer | undefined} checked={checked} onAnswer={onAnswer} />
      ) : isFillQuestion(question) ? (
        <FillQuestionView question={question} answer={answer as BlankAnswer | undefined} checked={checked} onAnswer={onAnswer} />
      ) : (
        <MultipleChoice question={question} answer={answer as number | undefined} checked={checked} onAnswer={onAnswer} />
      )}

      {pending && (
        <aside className="rounded-xl border border-[#d6e2fb] bg-[#f3f7fe] px-4 py-3 dark:border-[#2c3a57] dark:bg-[#1b2232]" aria-live="polite">
          <strong className="block text-sm text-neutral-800 dark:text-night-ink">{question.type === "proof" ? "Sent for review" : "Still checking"}</strong>
          <p className="m-0 mt-0.5 text-[13px] leading-[1.4] text-ink-soft dark:text-night-soft">
            {question.type === "proof" ? "A reviewer will check your work. You can continue once it’s approved." : "Your formula is being worked out. Check again in a moment."}
          </p>
        </aside>
      )}

      {/* Nothing about correctness or the explanation is derived while a retry
          is left, so there is nothing to spoil even by inspecting the page. */}
      {!checked && retrying && !pending && (
        <aside className="flex items-center gap-3 rounded-xl border border-[#f0dfa8] bg-[#fdf6e3] px-4 py-2.5 max-tab:items-start dark:border-[#d9a92f] dark:bg-[#4a3a0e]" aria-live="polite">
          <DevyMood mood="neutral" className="size-9 flex-none" />
          <div className="min-w-0 flex-1">
            <strong className="block text-sm text-neutral-800 dark:text-[#ffe08a]">Not quite yet</strong>
            <p className="m-0 mt-0.5 text-[13px] leading-[1.4] text-ink-soft dark:text-[#f1dfaa]">Have another look and try again.</p>
          </div>
          <AskDevyButton onClick={onAskDevy} />
        </aside>
      )}

      {/* A question is only checked once the server has called it right. */}
      {checked && (
        <div className="animate-answer-correct rounded-2xl border border-[#b6e3ca] bg-[#e7f6ee] px-5 py-3.5 dark:border-[#2b5540] dark:bg-[#16281f]">
          <strong className="block text-sm text-[#197a4b] dark:text-[#6ee7a8]">Correct</strong>
          {question.explanation && (
            <p className="m-0 mt-2 text-[15px] leading-[1.55] text-neutral-800 dark:text-night-ink">
              <RichText content={question.explanation} />
            </p>
          )}
        </div>
      )}

      {checked && (
        <aside className="flex items-center gap-3 rounded-xl border border-[#e7e7e7] bg-white px-4 py-2.5 max-tab:items-start dark:border-night-line dark:bg-[#262626]" aria-label="Get help from Devy">
          <DevyMood mood="neutral" className="size-9 flex-none" />
          <div className="min-w-0 flex-1">
            <strong className="block text-sm text-neutral-800 dark:text-night-ink">Want the why?</strong>
            <p className="m-0 mt-0.5 text-[13px] leading-[1.4] text-ink-soft dark:text-night-soft">Devy can unpack why this answer works.</p>
          </div>
          <AskDevyButton onClick={onAskDevy} />
        </aside>
      )}
    </section>
  );
}
