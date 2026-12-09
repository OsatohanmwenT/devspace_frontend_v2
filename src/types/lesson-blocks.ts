// The blocks a lesson step is built from, as the backend sends them. Only the
// fields the player shows are listed.

export type ProseRole = "intro" | "definition" | "mechanism" | "example" | "walkthrough" | "misconception" | "takeaway";

export type DiagramNode = { id: string; label: string; fields?: string[] };
export type DiagramEdge = { from: string; to: string; label?: string; cardinality?: string };

// A table's data lives in a separate asset; `columns` picks and orders what is
// shown, and `variant_id` picks an edited copy of it (such as one with mistakes in).
export type AssetRef = { asset_id: string; variant_id?: string; columns?: string[]; max_rows?: number };
// A row named by its values in a few columns: the nth row that matches.
export type RowRef = { where: Record<string, Cell>; occurrence?: number };

export type DataTableBlock = {
  type: "data_table";
  asset_ref?: AssetRef;
  caption?: string;
  highlight?: { target: { kind: "row" | "cell"; row: RowRef; column?: string }; label: string }[];
  tag_columns?: { column: string; tag: string }[];
  // A table worked out ahead of time, shown as it is instead of fetched.
  result?: { columns: string[]; rows: Cell[][] };
};

export type DiagramBlock = {
  type: "diagram";
  title?: string;
  diagram_kind?: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  positions?: Record<string, { x: number; y: number }>;
  alt_text?: string;
};

export type ProcessFlowBlock = { type: "process_flow"; title?: string; direction?: "LR" | "TB"; nodes: DiagramNode[]; edges: DiagramEdge[]; alt_text?: string };

export type SpreadsheetBlock = {
  type: "spreadsheet_grid";
  asset_ref: AssetRef;
  sheet_name?: string;
  range: string;
  show_formula_bar?: boolean;
  cells?: { ref: string; formula?: string }[];
  computed_values?: Record<string, Cell>;
  annotations?: { target: string; text: string }[];
};

export type MediaGroupBlock = {
  type: "media_group";
  group_title: string;
  bridge?: { before?: string; after?: string };
  segments: { segment_id: string; video_id: string; start_seconds?: number; end_seconds?: number; label: string; summary?: string }[];
};

// A panel inside a comparison: any block that draws a picture of something.
export type PanelBlock = DataTableBlock | DiagramBlock | ProcessFlowBlock;

export type Block =
  | { type: "prose"; text: string; role?: ProseRole }
  | { type: "heading"; text: string }
  | { type: "callout"; tone: "info" | "tip" | "warning" | "misconception"; text: string }
  | { type: "up_next"; title: string; text?: string }
  | PanelBlock
  | SpreadsheetBlock
  | MediaGroupBlock
  | { type: "side_by_side"; left: PanelBlock; right: PanelBlock; left_label?: string; right_label?: string; takeaway?: string }
  | { type: "before_after"; before: PanelBlock; after: PanelBlock; change_summary?: string }
  | { type: "annotated_image"; asset_id: string; alt_text: string }
  | { type: "code_walkthrough"; language: string; code: string; annotations?: { start_line: number; end_line: number; text: string }[] };

export type Cell = string | number | boolean | null;

// A table asset: typed columns and rows of plain values, plus any edited copies.
type Table = { columns: { name: string; type: string }[]; rows: Cell[][] };
export type Dataset = Table & { variants?: (Table & { variant_id: string })[] };
