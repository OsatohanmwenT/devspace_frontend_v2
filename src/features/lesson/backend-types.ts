import type { AssetRef, Block } from "~/types/lesson-blocks";

// The backend's public lesson, as far as this player renders it. Fields we do
// not show are left out.

// A question the server grades. The public part never contains the answer.
export type Interaction =
  | {
      type: "choice";
      interaction_id: string;
      public: { prompt: string; options: { option_id: string; text: string }[]; selection: "single" | "multiple" };
    }
  | {
      // Sort each item into one of the buckets.
      type: "classify";
      interaction_id: string;
      public: { prompt: string; items: { item_id: string; text: string }[]; buckets: { bucket_id: string; label: string }[] };
    }
  | {
      // Put the items in order. The follow-up question is not graded, so it is not shown.
      type: "ordering";
      interaction_id: string;
      public: { prompt: string; items: { item_id: string; text: string }[] };
    }
  | {
      // Pick what each task asks for in a table. `row_selector_columns` names
      // the columns that identify a row, never which row is right.
      type: "table_select";
      interaction_id: string;
      public: {
        asset_ref: AssetRef;
        intro?: string;
        tasks: { task_id: string; prompt: string; target_kind: "row" | "column" | "cell"; row_selector_columns?: string[] }[];
      };
    }
  | {
      // Flag the cells that are wrong, and what is wrong with each.
      type: "find_issues";
      interaction_id: string;
      public: {
        asset_ref: AssetRef;
        instructions: string;
        categories: { category_id: string; label: string }[];
        goal_count: number;
        row_selector_columns?: string[];
        row_selector_column_sets?: string[][];
      };
    }
  | {
      // A formula for one cell, worked out by the server's spreadsheet engine.
      type: "formula_entry";
      interaction_id: string;
      public: { prompt: string; asset_ref: AssetRef; sheet_name?: string; target_cell: string; allowed_functions?: string[] };
    }
  | {
      // Work done elsewhere, sent as evidence for a person to review.
      type: "external_proof";
      interaction_id: string;
      public: { instruction: string; checklist?: string[]; evidence_kinds: ("text" | "url" | "file" | "screenshot")[] };
    };

export type Step = {
  step_id: string;
  type?: "explainer" | "check" | "hands_on" | "video" | "recap";
  // Only required steps count towards completion.
  required: boolean;
  title: string;
  eyebrow?: string;
  lede?: string;
  blocks: Block[];
  interaction?: Interaction;
};

// The server's grade for one answer. Feedback is always null, so we show none.
// Formulas and written work are graded later: until then the attempt is
// "pending", and "failed" if the server could not grade it at all.
export type Attempt = { attempt_id: string; correct: boolean | null; status?: "pending" | "failed" };

// `scenario_registry_hash` pins where the lesson's tables and images are fetched from.
export type StepLesson = { title: string; steps: Step[]; tile_version_id?: string; scenario_registry_hash?: string };

// Where the server says the learner is. `next_step` counts required steps only.
export type Progress = {
  tile_id: string;
  tile_version_id: string;
  content_hash: string;
  next_step: number;
  completed_at: string | null;
};

// The immutable version the server pinned for this learner.
export type PinnedLesson = { lesson: StepLesson; progress: Progress };
