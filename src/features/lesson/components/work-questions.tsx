import { Checkbox } from "~/components/ui/checkbox";
import { CheckIcon } from "~/components/ui/icons";
import type { FormulaQuestion, ProofQuestion } from "~/types/lesson";
import { useDataset } from "../api/lesson-assets";
import type { ProofAnswer } from "../lib/question-state";
import { BODY, LABEL, NOTE } from "./blocks/styles";
import { LETTERS, Spreadsheet, TableStatus, parseRef } from "./blocks/table-blocks";

const FIELD =
  "w-full rounded-xl border border-[#e1e1e1] bg-white px-3.5 py-2.5 text-[15px] leading-normal text-neutral-800 outline-none placeholder:text-[#a3a3a3] focus-visible:border-[#6699ec] focus-visible:ring-2 focus-visible:ring-[#6699ec]/30 disabled:opacity-70 dark:border-night-line dark:bg-night-card dark:text-night-ink";
const FIELD_LABEL = `${LABEL} text-ink-soft dark:text-night-soft`;

type FormulaProps = { question: FormulaQuestion; answer: string | undefined; locked: boolean; assetPath?: string; onAnswer: (formula: string) => void };

// The sheet with the answer's cell marked, and a box to write the formula in.
export function FormulaQuestionView({ question, answer, locked, assetPath, onAnswer }: FormulaProps) {
  const asset = useDataset(assetPath, question.table.asset_id);
  const target = parseRef(question.targetCell);
  // Wide and tall enough for the data (headers in row 1) and the answer's cell.
  const range = asset.data && target && `A1:${LETTERS[Math.max(asset.data.columns.length - 1, target.column)]}${Math.max(asset.data.rows.length + 1, target.row)}`;

  return (
    <div className="grid gap-4">
      <p className={`${BODY} whitespace-pre-line`}>{question.intro}</p>
      {range ? (
        <Spreadsheet
          block={{ type: "spreadsheet_grid", asset_ref: question.table, sheet_name: question.sheetName, range, annotations: [{ target: question.targetCell, text: "Your formula goes here" }] }}
          assetPath={assetPath}
        />
      ) : (
        <TableStatus failed={asset.isError || !assetPath || !target} onRetry={() => asset.refetch()} />
      )}
      <label className="grid gap-2">
        <span className={FIELD_LABEL}>Formula for {question.targetCell}</span>
        <textarea
          className={`${FIELD} min-h-28 resize-y font-mono text-sm`}
          value={answer ?? ""}
          placeholder="="
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          disabled={locked}
          onChange={(event) => onAnswer(event.target.value)}
        />
      </label>
      {question.functions.length > 0 && (
        <p className={`${NOTE} flex flex-wrap items-center gap-1.5`}>
          Functions you can use:
          {question.functions.map((name) => (
            <code key={name} className="rounded bg-[#f0f0ee] px-1.5 py-px font-mono text-xs text-neutral-700 dark:bg-white/[0.06] dark:text-[#d4d4d6]">
              {name}
            </code>
          ))}
        </p>
      )}
    </div>
  );
}

type ProofProps = { question: ProofQuestion; answer: ProofAnswer | undefined; locked: boolean; onAnswer: (work: ProofAnswer) => void };

// The brief and its checklist, then the learner's work: written out, a link to
// it, or both, as the task allows. A person reviews it later.
export function ProofQuestionView({ question, answer, locked, onAnswer }: ProofProps) {
  const work = answer ?? { text: "", url: "", attested: false };
  const update = (patch: Partial<ProofAnswer>) => onAnswer({ ...work, ...patch });
  const textAllowed = question.evidence.includes("text");

  return (
    <div className="grid gap-4">
      <p className={`${BODY} whitespace-pre-line`}>{question.intro}</p>
      {question.checklist.length > 0 && (
        <section className="grid gap-2.5 rounded-xl border border-[#e1e1e1] bg-white px-4 py-3.5 dark:border-night-line dark:bg-night-card">
          <h2 className={`m-0 ${FIELD_LABEL}`}>What to include</h2>
          <ul className="m-0 grid list-none gap-2 p-0">
            {question.checklist.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-normal text-neutral-800 dark:text-night-ink">
                <CheckIcon className="mt-0.5 size-4 flex-none text-[#6699ec]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}
      {textAllowed && (
        <label className="grid gap-2">
          <span className={FIELD_LABEL}>Your work</span>
          <textarea className={`${FIELD} min-h-56 resize-y`} value={work.text} disabled={locked} onChange={(event) => update({ text: event.target.value })} />
        </label>
      )}
      {question.evidence.includes("url") && (
        <label className="grid gap-2">
          <span className={FIELD_LABEL}>Link{textAllowed && " (optional)"}</span>
          <input type="url" className={FIELD} value={work.url} placeholder="https://" disabled={locked} onChange={(event) => update({ url: event.target.value })} />
        </label>
      )}
      {question.evidence.length === 0 ? (
        <p className={NOTE}>This task needs a file upload, which isn’t available yet.</p>
      ) : (
        <label className="flex items-center gap-2.5 text-sm text-neutral-800 dark:text-night-ink">
          <Checkbox checked={work.attested} disabled={locked} onCheckedChange={(checked) => update({ attested: checked === true })} />
          This is my own work
        </label>
      )}
    </div>
  );
}
