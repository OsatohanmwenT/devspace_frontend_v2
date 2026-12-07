import type { OrderingQuestion } from "~/types/lesson";

type OrderingProps = {
  question: OrderingQuestion;
  answer: number[] | undefined;
  checked: boolean;
  onAnswer: (order: number[]) => void;
};

function MoveButton({ label, down, disabled, onClick }: { label: string; down?: boolean; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className="focus-ring grid size-8 place-items-center rounded-lg text-ink-soft enabled:hover:bg-black/[0.05] enabled:hover:text-neutral-800 disabled:opacity-30 dark:text-night-soft dark:enabled:hover:bg-white/[0.06] dark:enabled:hover:text-night-ink"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" className={`size-4 ${down ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 15 6-6 6 6" />
      </svg>
    </button>
  );
}

// The items as a numbered list, each moved up or down a place at a time.
export function OrderingQuestionView({ question, answer, checked, onAnswer }: OrderingProps) {
  const order = answer ?? question.items.map((_, index) => index);
  const move = (position: number, by: number) => {
    const next = [...order];
    [next[position], next[position + by]] = [next[position + by], next[position]];
    onAnswer(next);
  };

  return (
    <ol className="m-0 grid list-none gap-2.5 p-0">
      {order.map((item, position) => (
        <li
          key={item}
          className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${
            checked ? "border-[#b6e3ca] bg-[#e7f6ee] dark:border-[#2b5540] dark:bg-[#16281f]" : "border-[#e1e1e1] bg-[#f5f5f5] dark:border-night-line dark:bg-[#262626]"
          }`}
        >
          <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-white text-xs font-semibold text-neutral-800 dark:bg-night-card dark:text-night-ink">{position + 1}</span>
          <p className="m-0 min-w-0 flex-1 text-[15px] leading-normal whitespace-pre-line text-neutral-800 first-line:font-semibold dark:text-night-ink">{question.items[item]}</p>
          <div className="flex flex-none flex-col">
            <MoveButton label={`Move item ${position + 1} up`} disabled={checked || position === 0} onClick={() => move(position, -1)} />
            <MoveButton label={`Move item ${position + 1} down`} down disabled={checked || position === order.length - 1} onClick={() => move(position, 1)} />
          </div>
        </li>
      ))}
    </ol>
  );
}
