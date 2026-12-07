import { useState } from "react";
import type { FindIssuesQuestion, TableSelectQuestion } from "~/types/lesson";
import { useDataset } from "../api/lesson-assets";
import type { TablePick } from "../lib/question-state";
import { rowRef, tableView, type TableView } from "../lib/table-view";
import { CELL, FRAME, HEAD, TableStatus, show } from "./blocks/table-blocks";
import { BODY, LABEL, NOTE } from "./blocks/styles";

const ACTIVE = "bg-[#e4eaf4] ring-2 ring-[#6699ec] ring-inset dark:bg-[#2f2e3e]";
const PICKED = "bg-[#f1f5fd] dark:bg-[#22283a]";
const RIGHT = "bg-[#e7f6ee] dark:bg-[#16281f]";
const FLAGGED = "bg-[#fdf3d6] dark:bg-[#3a2f12]";

// Does a pick cover this cell? A row pick covers its row, a column pick its column.
const covers = (pick: TablePick | undefined, rowIndex: number, column: string) =>
  Boolean(pick) && (pick!.rowIndex === undefined || pick!.rowIndex === rowIndex) && (pick!.column === undefined || pick!.column === column);

// How a pick reads in words: the row by its identifying values, then the column.
const describe = (view: TableView, pick: TablePick, rowColumns: string[]) =>
  [pick.rowIndex !== undefined && rowColumns.map((column) => show(view.records[pick.rowIndex!][column])).join(" · "), pick.column].filter(Boolean).join(" · ");

type PickTableProps = {
  view: TableView;
  label: string;
  disabled: boolean;
  cellClass: (rowIndex: number, column: string) => string;
  onPick: (rowIndex: number, column: string) => void;
  onPickColumn?: (column: string) => void;
};

// A table whose every cell can be tapped, and whose headers too when whole
// columns are being picked.
function PickTable({ view, label, disabled, cellClass, onPick, onPickColumn }: PickTableProps) {
  return (
    <div className={FRAME}>
      <table className="w-full border-collapse text-left text-[13px]" aria-label={label}>
        <thead>
          <tr>
            {view.columns.map((column) => (
              <th key={column} scope="col" className={`${HEAD} p-0`}>
                {onPickColumn ? (
                  <button type="button" className="block w-full px-3 py-2 text-left outline-none hover:bg-black/[0.03] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset" disabled={disabled} onClick={() => onPickColumn(column)}>
                    {column}
                  </button>
                ) : (
                  <span className="block px-3 py-2">{column}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {view.records.map((record, rowIndex) => (
            <tr key={rowIndex}>
              {view.columns.map((column) => {
                const value = show(record[column]);
                return (
                  <td key={column} className={`${CELL} p-0 ${cellClass(rowIndex, column)}`}>
                    <button
                      type="button"
                      className={`block min-h-9 w-full px-3 py-2 text-left outline-none enabled:hover:bg-black/[0.03] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset dark:enabled:hover:bg-white/[0.04] ${
                        typeof record[column] === "number" ? "text-right tabular-nums" : value.length > 24 ? "min-w-[22ch]" : "whitespace-nowrap"
                      }`}
                      aria-label={`${column}: ${value || "empty"}`}
                      disabled={disabled}
                      onClick={() => onPick(rowIndex, column)}
                    >
                      {value}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Loads a question's table; shows the loader or the failure until it can.
function useTable(assetPath: string | undefined, table: TableSelectQuestion["table"]) {
  const asset = useDataset(assetPath, table.asset_id);
  const view = asset.data ? tableView(asset.data, table) : null;
  return { view, status: !view && <TableStatus failed={asset.isError || !assetPath || Boolean(asset.data)} onRetry={() => asset.refetch()} /> };
}

const HINTS = { cell: "Tap a cell", row: "Tap any cell in the row", column: "Tap the column’s name" };

type TableSelectProps = {
  question: TableSelectQuestion;
  answer: (TablePick | undefined)[] | undefined;
  checked: boolean;
  assetPath?: string;
  onAnswer: (answer: (TablePick | undefined)[]) => void;
};

// One task at a time above the table. Tapping the table answers the task on
// show, then moves to the next one still open.
export function TableSelectView({ question, answer, checked, assetPath, onAnswer }: TableSelectProps) {
  const { view, status } = useTable(assetPath, question.table);
  const picks = answer ?? question.tasks.map(() => undefined);
  const [active, setActive] = useState(() => Math.max(picks.indexOf(undefined), 0));
  const task = question.tasks[active];
  const current = picks[active];

  const pick = (rowIndex: number | undefined, column: string) => {
    if (!view) return;
    const chosen: TablePick = {
      ...(task.target !== "column" && rowIndex !== undefined && { rowIndex, row: rowRef(view.records, rowIndex, task.rowColumns) }),
      ...(task.target !== "row" && { column }),
    };
    const next = picks.map((existing, index) => (index === active ? chosen : existing));
    onAnswer(next);
    const open = next.findIndex((existing, index) => !existing && index > active);
    const anyOpen = next.indexOf(undefined);
    if (open !== -1 || anyOpen !== -1) setActive(open !== -1 ? open : anyOpen);
  };

  return (
    <div className="grid gap-4">
      {question.intro && <p className={BODY}>{question.intro}</p>}
      <section className="sticky top-0 z-1 grid gap-2.5 rounded-xl border border-[#e1e1e1] bg-white px-4 py-3 shadow-[0_6px_16px_-12px_rgba(0,0,0,0.25)] dark:border-night-line dark:bg-night-card" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <span className={`${LABEL} text-ink-soft dark:text-night-soft`}>
            Task {active + 1} of {question.tasks.length}
          </span>
          <div className="flex flex-wrap justify-end gap-1.5" role="group" aria-label="Tasks">
            {question.tasks.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`focus-ring size-3 rounded-full ${index === active ? "bg-brand" : picks[index] ? "bg-[#9db8f2] dark:bg-[#4a5f8f]" : "bg-[#e1e1e1] dark:bg-night-line"}`}
                aria-label={`Task ${index + 1}${picks[index] ? ", answered" : ""}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
        <p className="m-0 text-[15px] leading-normal text-neutral-800 dark:text-night-ink">{task.prompt}</p>
        <p className={NOTE}>{current && view ? `Picked: ${describe(view, current, task.rowColumns)}` : HINTS[task.target]}</p>
      </section>
      {status || (
        <PickTable
          view={view!}
          label="Table to pick from"
          disabled={checked}
          cellClass={(rowIndex, column) => (covers(current, rowIndex, column) ? (checked ? RIGHT : ACTIVE) : picks.some((other) => covers(other, rowIndex, column)) ? (checked ? RIGHT : PICKED) : "")}
          onPick={(rowIndex, column) => pick(rowIndex, column)}
          onPickColumn={task.target === "column" ? (column) => pick(undefined, column) : undefined}
        />
      )}
    </div>
  );
}

type FindIssuesProps = {
  question: FindIssuesQuestion;
  answer: TablePick[] | undefined;
  checked: boolean;
  assetPath?: string;
  onAnswer: (answer: TablePick[]) => void;
};

// Tap a cell, then say what is wrong with it in the panel that sticks to the
// bottom (below the table, so nothing moves under the pointer). Each flag is a
// cell and its kind of mistake; tapping a flagged cell again can change or drop it.
export function FindIssuesView({ question, answer, checked, assetPath, onAnswer }: FindIssuesProps) {
  const { view, status } = useTable(assetPath, question.table);
  const flags = answer ?? [];
  const [spot, setSpot] = useState<{ rowIndex: number; column: string } | null>(null);
  const flagAt = (rowIndex: number, column: string) => flags.findIndex((flag) => flag.rowIndex === rowIndex && flag.column === column);
  const current = spot ? flags[flagAt(spot.rowIndex, spot.column)] : undefined;
  const over = flags.length > question.goalCount;

  const flag = (category: number | null) => {
    if (!spot || !view) return;
    const others = flags.filter((_, index) => index !== flagAt(spot.rowIndex, spot.column));
    onAnswer(category === null ? others : [...others, { ...spot, row: rowRef(view.records, spot.rowIndex, question.rowColumns), category }]);
    setSpot(null);
  };

  return (
    <div className="grid gap-4">
      <p className={BODY}>{question.intro}</p>
      <p className={`m-0 text-[13px] font-semibold ${over ? "text-[#8a6a12] dark:text-[#f1cf6b]" : "text-ink-soft dark:text-night-soft"}`} aria-live="polite">
        {flags.length} of {question.goalCount} flagged{over && " · remove one"}
      </p>
      {status || (
        <PickTable
          view={view!}
          label="Table to check"
          disabled={checked}
          cellClass={(rowIndex, column) => {
            const flagged = flagAt(rowIndex, column) !== -1;
            if (spot?.rowIndex === rowIndex && spot.column === column) return ACTIVE;
            return flagged ? (checked ? RIGHT : FLAGGED) : "";
          }}
          onPick={(rowIndex, column) => setSpot({ rowIndex, column })}
        />
      )}
      {spot && view && (
        <section className="sticky bottom-0 z-1 grid gap-2.5 rounded-xl border border-[#e1e1e1] bg-white px-4 py-3 shadow-[0_-6px_16px_-12px_rgba(0,0,0,0.25)] dark:border-night-line dark:bg-night-card" aria-label="Flag this cell">
          <span className={`${LABEL} text-ink-soft dark:text-night-soft`}>{describe(view, spot, question.rowColumns)}</span>
          <p className="m-0 text-[15px] font-medium text-neutral-800 dark:text-night-ink">What’s wrong here?</p>
          <div className="flex flex-wrap gap-2">
            {question.categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`focus-ring min-h-9 rounded-lg border px-3 text-left text-sm font-medium ${
                  current?.category === index ? "border-[#6699ec] bg-[#e4eaf4] text-neutral-800 dark:bg-[#2f2e3e] dark:text-night-ink" : "border-[#e1e1e1] bg-white text-ink-soft hover:border-[#6699ec] dark:border-night-line dark:bg-night-card dark:text-night-soft"
                }`}
                aria-pressed={current?.category === index}
                onClick={() => flag(index)}
              >
                {category}
              </button>
            ))}
            <button type="button" className="focus-ring min-h-9 rounded-lg px-3 text-sm font-medium text-ink-soft hover:text-neutral-800 dark:text-night-soft dark:hover:text-night-ink" onClick={() => (current ? flag(null) : setSpot(null))}>
              {current ? "Not a mistake" : "Cancel"}
            </button>
          </div>
        </section>
      )}
      {view && flags.length > 0 && (
        <ul className="m-0 grid list-none gap-1.5 p-0" aria-label="Your flags">
          {flags.map((flagged) => (
            <li key={`${flagged.rowIndex}-${flagged.column}`} className={`${NOTE} flex items-start gap-2`}>
              <i className={`mt-1 size-3 flex-none rounded-sm ${checked ? RIGHT : FLAGGED}`} aria-hidden="true" />
              <span>
                <strong className="font-semibold text-neutral-800 dark:text-night-ink">{describe(view, flagged, question.rowColumns)}</strong> · {question.categories[flagged.category!]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
