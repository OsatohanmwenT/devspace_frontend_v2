import { describe, expect, it } from "vitest";
import type { Dataset } from "~/types/lesson-blocks";
import { findRow, rowRef, tableView } from "./table-view";

const dataset: Dataset = {
  columns: [{ name: "id", type: "string" }, { name: "team", type: "string" }, { name: "amount", type: "number" }],
  rows: [["a", "north", 1], ["b", "south", 2], ["c", "north", 3]],
  variants: [{ variant_id: "flawed", columns: [{ name: "id", type: "string" }], rows: [["x"]] }],
};

describe("tableView", () => {
  it("shows the chosen columns, in order, up to the row limit", () => {
    expect(tableView(dataset, { asset_id: "d", columns: ["amount", "id"], max_rows: 2 })).toEqual({
      columns: ["amount", "id"],
      records: [{ id: "a", team: "north", amount: 1 }, { id: "b", team: "south", amount: 2 }],
    });
  });

  it("uses the edited copy when asked, and nothing when it is missing", () => {
    expect(tableView(dataset, { asset_id: "d", variant_id: "flawed" })?.records).toEqual([{ id: "x" }]);
    expect(tableView(dataset, { asset_id: "d", variant_id: "gone" })).toBeNull();
  });
});

describe("rowRef", () => {
  const { records } = tableView(dataset, { asset_id: "d" })!;

  it("names a row by its values and which match it is", () => {
    expect(rowRef(records, 2, ["team"])).toEqual({ where: { team: "north" }, occurrence: 1 });
    expect(rowRef(records, 1, ["id"])).toEqual({ where: { id: "b" }, occurrence: 0 });
  });

  it("finds the row a reference names", () => {
    expect(findRow(records, rowRef(records, 2, ["team"]))).toBe(2);
  });
});
