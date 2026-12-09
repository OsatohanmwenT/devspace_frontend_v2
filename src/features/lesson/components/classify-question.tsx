import type { ClassifyQuestion } from "~/types/lesson";
import { emptyAnswer, type BlankAnswer } from "../lib/question-state";

type ClassifyQuestionProps = {
  question: ClassifyQuestion;
  answer: BlankAnswer | undefined;
  checked: boolean;
  onAnswer: (answer: BlankAnswer) => void;
};

// Each statement as a card with one button per bucket. Picking a bucket sorts
// that statement; the answer is every statement's bucket, in order.
export function ClassifyQuestionView({ question, answer, checked, onAnswer }: ClassifyQuestionProps) {
  const picks = answer ?? (emptyAnswer(question) as BlankAnswer);
  const sorted = picks.filter((pick) => pick !== undefined).length;

  return (
    <div className="grid gap-3">
      <p className="m-0 text-[13px] text-ink-soft dark:text-night-soft" aria-live="polite">
        {sorted} of {question.items.length} sorted
      </p>
      <ol className="m-0 grid list-none gap-3 p-0">
        {question.items.map((item, itemIndex) => (
          <li key={itemIndex} className="grid gap-3 rounded-xl border border-[#e1e1e1] bg-[#f5f5f5] px-4 py-3 dark:border-night-line dark:bg-[#262626]">
            <p className="m-0 text-[15px] leading-normal text-neutral-800 dark:text-night-ink">{item}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={`Sort statement ${itemIndex + 1}`}>
              {question.buckets.map((bucket, bucketIndex) => {
                const selected = picks[itemIndex] === bucketIndex;
                const state =
                  selected && checked
                    ? "border-[#b6e3ca] bg-[#e7f6ee] text-[#197a4b] dark:border-[#2b5540] dark:bg-[#16281f] dark:text-[#6ee7a8]"
                    : selected
                      ? "animate-choice-in border-[#6699ec] bg-[#e4eaf4] text-neutral-800 dark:bg-[#2f2e3e] dark:text-night-ink"
                      : "border-[#e1e1e1] bg-white text-ink-soft enabled:hover:border-[#6699ec] dark:border-night-line dark:bg-night-card dark:text-night-soft";
                return (
                  <button
                    key={bucketIndex}
                    type="button"
                    className={`focus-ring min-h-9 rounded-lg border px-3 text-left text-sm font-medium transition-[border-color,background] duration-[120ms] active:not-disabled:scale-[0.985] ${state}`}
                    aria-pressed={selected}
                    disabled={checked}
                    onClick={() => onAnswer(picks.map((pick, index) => (index === itemIndex ? bucketIndex : pick)))}
                  >
                    {bucket}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
