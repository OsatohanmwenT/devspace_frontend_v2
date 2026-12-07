import type { AssetRef, Cell, Dataset, RowRef } from "~/types/lesson-blocks";

export type TableRow = Record<string, Cell>;
export type TableView = { columns: string[]; records: TableRow[] };

export const toRecords = (columns: string[], rows: Cell[][]): TableRow[] => rows.map((row) => Object.fromEntries(columns.map((column, index) => [column, row[index]])));

// What a reference shows of a dataset: the chosen copy, the chosen columns in
// their order, and at most the chosen number of rows. Null when the copy is missing.
export function tableView(dataset: Dataset, ref: AssetRef): TableView | null {
  const source = ref.variant_id ? dataset.variants?.find((variant) => variant.variant_id === ref.variant_id) : dataset;
  if (!source) return null;
  const columns = source.columns.map((column) => column.name);
  return { columns: ref.columns ?? columns, records: toRecords(columns, source.rows).slice(0, ref.max_rows) };
}

// A row as the server names it: its values in the given columns, and which of
// the rows with those values it is.
export function rowRef(records: TableRow[], rowIndex: number, columns: string[]): RowRef {
  const where = Object.fromEntries(columns.map((column) => [column, records[rowIndex][column]]));
  const occurrence = records.slice(0, rowIndex).filter((record) => columns.every((column) => record[column] === where[column])).length;
  return { where, occurrence };
}

// The rows a reference points at: the nth whose values match.
export function findRow(records: TableRow[], { where, occurrence = 0 }: RowRef) {
  const hits = records.flatMap((record, index) => (Object.entries(where).every(([column, value]) => record[column] === value) ? [index] : []));
  return hits[occurrence];
}
