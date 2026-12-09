import { useState } from "react";
import { Spinner } from "~/components/ui/spinner";
import type { Cell, DataTableBlock, Dataset, SpreadsheetBlock } from "~/types/lesson-blocks";
import { useDataset } from "../../api/lesson-assets";
import { findRow, tableView, toRecords, type TableRow } from "../../lib/table-view";
import { NOTE } from "./styles";

export const FRAME = "overflow-auto rounded-xl border border-[#e1e1e1] bg-white dark:border-night-line dark:bg-night-card";
export const HEAD = "border-b border-[#e1e1e1] bg-[#f5f5f3] px-3 py-2 font-semibold whitespace-nowrap text-neutral-800 dark:border-night-line dark:bg-[#262626] dark:text-night-ink";
export const CELL = "border-t border-[#eeeeec] px-3 py-2 align-top text-neutral-700 dark:border-[#2e2e2e] dark:text-[#d4d4d6]";
export const MARKED = "bg-[#eaf1fe] dark:bg-[#1e2a44]";

export const show = (value: Cell | undefined) => (value === null || value === undefined ? "" : String(value));

// While a table loads, or when it could not.
export function TableStatus({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  return (
    <div className={`${FRAME} grid min-h-28 place-items-center p-4`}>
      {failed ? (
        <p className={NOTE}>
          This table didn’t load.{" "}
          <button type="button" className="focus-ring rounded font-semibold text-brand hover:underline" onClick={onRetry}>
            Try again
          </button>
        </p>
      ) : (
        <Spinner className="size-8" />
      )}
    </div>
  );
}

// The rows and cells a table's highlights point at.
const resolveMarks = (records: TableRow[], highlight: DataTableBlock["highlight"] = []) =>
  highlight.map(({ target, label }) => ({ row: findRow(records, target.row), column: target.kind === "cell" ? target.column : undefined, label }));

export function DataTable({ block, assetPath }: { block: DataTableBlock; assetPath?: string }) {
  const asset = useDataset(block.result ? undefined : assetPath, block.asset_ref?.asset_id);
  const view = block.result ? { columns: block.result.columns, records: toRecords(block.result.columns, block.result.rows) } : asset.data && block.asset_ref && tableView(asset.data, block.asset_ref);
  if (!view) return <TableStatus failed={asset.isError || !assetPath || Boolean(asset.data)} onRetry={() => asset.refetch()} />;

  const { columns, records } = view;
  const tags = Object.fromEntries((block.tag_columns ?? []).map(({ column, tag }) => [column, tag]));
  const marks = resolveMarks(records, block.highlight);

  return (
    <figure className="m-0 grid gap-2">
      <div className={FRAME}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className={`${HEAD} align-bottom`}>
                  {column}
                  {tags[column] && <span className="mt-1 block w-fit rounded-md bg-[#e4eaf4] px-1.5 py-0.5 text-[11px] font-medium text-brand-deep dark:bg-[#2f2e3e] dark:text-[#a9c1f5]">{tags[column]}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((record, rowIndex) => (
              <tr key={rowIndex} className={marks.some((mark) => mark.row === rowIndex && !mark.column) ? MARKED : ""}>
                {columns.map((column) => {
                  const value = record[column];
                  const marked = marks.some((mark) => mark.row === rowIndex && mark.column === column);
                  return (
                    <td key={column} className={`${CELL} ${typeof value === "number" ? "text-right tabular-nums" : show(value).length > 24 ? "min-w-[22ch]" : "whitespace-nowrap"} ${marked ? MARKED : ""}`}>
                      {show(value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(marks.length > 0 || block.caption) && (
        <figcaption className="grid gap-1">
          {marks.map((mark) => (
            <span key={mark.label} className={`${NOTE} flex items-center gap-2`}>
              <i className={`size-3 flex-none rounded-sm border border-[#c9d8f6] dark:border-[#34466d] ${MARKED}`} aria-hidden="true" />
              {mark.label}
            </span>
          ))}
          {block.caption && <span className={NOTE}>{block.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// "C4" as a zero-based column and a one-based row.
export function parseRef(ref: string) {
  const match = /^([A-Z])(\d+)$/.exec(ref);
  return match ? { column: LETTERS.indexOf(match[1]), row: Number(match[2]) } : null;
}

function inRange(column: number, row: number, range: string) {
  const [start, end = start] = range.split(":").map(parseRef);
  return Boolean(start && end && column >= start.column && column <= end.column && row >= start.row && row <= end.row);
}

// A cell's value: what the sheet worked out, else the data, whose first row is
// the column names.
function cellValue(dataset: Dataset, computed: SpreadsheetBlock["computed_values"], column: number, row: number) {
  const ref = `${LETTERS[column]}${row}`;
  if (computed && ref in computed) return computed[ref];
  return row === 1 ? dataset.columns[column]?.name : dataset.rows[row - 2]?.[column];
}

// A small spreadsheet: tap a cell to see its formula, with the noted ranges shaded.
export function Spreadsheet({ block, assetPath }: { block: SpreadsheetBlock; assetPath?: string }) {
  const asset = useDataset(assetPath, block.asset_ref.asset_id);
  const formulas = Object.fromEntries((block.cells ?? []).flatMap((cell) => (cell.formula ? [[cell.ref, cell.formula]] : [])));
  const [selected, setSelected] = useState<string | null>(() => Object.keys(formulas)[0] ?? null);
  const [start, end] = block.range.split(":").map(parseRef);
  if (!asset.data || !start || !end) return <TableStatus failed={asset.isError || !assetPath} onRetry={() => asset.refetch()} />;

  const dataset = asset.data;
  const columns = Array.from({ length: end.column - start.column + 1 }, (_, index) => start.column + index);
  const rows = Array.from({ length: end.row - start.row + 1 }, (_, index) => start.row + index);
  const position = selected && parseRef(selected);
  const notes = block.annotations ?? [];

  return (
    <figure className="m-0 grid gap-2">
      {block.show_formula_bar && position && (
        <div className="flex items-center gap-3 rounded-xl border border-[#e1e1e1] bg-white px-3 py-2 font-mono text-[13px] dark:border-night-line dark:bg-night-card">
          <span className="w-8 font-semibold text-neutral-800 dark:text-night-ink">{selected}</span>
          <i className="text-ink-soft not-italic dark:text-night-soft">fx</i>
          <span className="min-w-0 truncate text-neutral-700 dark:text-[#d4d4d6]">{formulas[selected!] ?? show(cellValue(dataset, block.computed_values, position.column, position.row))}</span>
        </div>
      )}
      <div className={FRAME}>
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              <th className={`${HEAD} w-9`} />
              {columns.map((column) => (
                <th key={column} scope="col" className={`${HEAD} text-center`}>
                  {LETTERS[column]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <th scope="row" className="border-t border-[#e1e1e1] bg-[#f5f5f3] px-2 text-center font-semibold text-ink-soft dark:border-night-line dark:bg-[#262626] dark:text-night-soft">
                  {row}
                </th>
                {columns.map((column) => {
                  const ref = `${LETTERS[column]}${row}`;
                  const value = cellValue(dataset, block.computed_values, column, row);
                  const noted = notes.some((note) => inRange(column, row, note.target));
                  return (
                    <td key={ref} className={`border-t border-l border-[#eeeeec] p-0 dark:border-[#2e2e2e] ${noted ? MARKED : ""}`}>
                      <button
                        type="button"
                        className={`block min-h-8 w-full min-w-16 px-2.5 py-1.5 text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset dark:text-[#d4d4d6] ${typeof value === "number" ? "text-right tabular-nums" : "text-left"} ${
                          ref === selected ? "ring-2 ring-brand ring-inset" : ""
                        }`}
                        aria-label={`${ref}${formulas[ref] ? `, ${formulas[ref]}` : ""}`}
                        aria-pressed={ref === selected}
                        onClick={() => setSelected(ref)}
                      >
                        {show(value)}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.sheet_name && <span className="w-fit rounded-md bg-[#f0f0ee] px-2 py-0.5 text-xs font-medium text-ink-soft dark:bg-white/[0.06] dark:text-night-soft">{block.sheet_name}</span>}
      {notes.length > 0 && (
        <figcaption className="grid gap-1.5">
          {notes.map((note) => (
            <span key={note.target} className={`${NOTE} flex items-start gap-2`}>
              <code className={`flex-none rounded px-1.5 py-px font-mono text-xs text-brand-deep dark:text-[#a9c1f5] ${MARKED}`}>{note.target}</code>
              {note.text}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
