import type { Activity, ArticleContent, Lesson, Question } from "~/types/lesson";
import type { Interaction, Step, StepLesson } from "../backend-types";

// For each question (keyed by its id, which is the step id), the server's
// interaction and the ids behind what is on screen, in order: a choice's
// options, a sort's items and buckets, an ordering's items, a table's tasks,
// or a hunt's categories.
export type Interactions = Record<string, { type: Interaction["type"]; interactionId: string; optionIds: string[]; bucketIds?: string[] }>;

// A reading step as one screen, drawn block by block. Its words are also kept
// as sections, which narration reads and Devy quotes.
function toArticle(step: Step): ArticleContent {
  return {
    eyebrow: step.eyebrow,
    title: step.title,
    intro: step.lede ?? "",
    sections: step.blocks.flatMap((block) => (block.type === "prose" || block.type === "callout" ? [{ title: "", body: block.text }] : [])),
    blocks: step.blocks,
  };
}

// A graded step as one question. The server never reveals the answer, so a
// choice's `correctIndex` is unknown (-1) and only the server judges it.
function toQuestion(step: Step, interactions: Interactions): Question | null {
  const interaction = step.interaction;
  if (!interaction) return null;
  const record = (optionIds: string[], bucketIds?: string[]) =>
    (interactions[step.step_id] = { type: interaction.type, interactionId: interaction.interaction_id, optionIds, bucketIds });
  const base = { id: step.step_id, explanation: "" };

  switch (interaction.type) {
    case "classify": {
      const { prompt, items, buckets } = interaction.public;
      record(items.map((item) => item.item_id), buckets.map((bucket) => bucket.bucket_id));
      return { ...base, type: "classify", prompt, items: items.map((item) => item.text), buckets: buckets.map((bucket) => bucket.label) };
    }
    case "ordering": {
      const { prompt, items } = interaction.public;
      record(items.map((item) => item.item_id));
      return { ...base, type: "ordering", prompt, items: items.map((item) => item.text) };
    }
    case "table_select": {
      const { asset_ref, intro, tasks } = interaction.public;
      record(tasks.map((task) => task.task_id));
      return {
        ...base,
        type: "table-select",
        prompt: "Find each answer in the table",
        intro,
        table: asset_ref,
        tasks: tasks.map((task) => ({ prompt: task.prompt, target: task.target_kind, rowColumns: task.row_selector_columns ?? [] })),
      };
    }
    case "find_issues": {
      const { asset_ref, instructions, categories, goal_count, row_selector_columns, row_selector_column_sets } = interaction.public;
      record([], categories.map((category) => category.category_id));
      return {
        ...base,
        type: "find-issues",
        prompt: "Find the mistakes in the table",
        intro: instructions,
        table: asset_ref,
        categories: categories.map((category) => category.label),
        goalCount: goal_count,
        // With several sets the server doesn't say which fits which row; the first is the best guess.
        rowColumns: row_selector_columns ?? row_selector_column_sets?.[0] ?? [],
      };
    }
    case "formula_entry": {
      const { prompt, asset_ref, sheet_name, target_cell, allowed_functions = [] } = interaction.public;
      record([]);
      return { ...base, type: "formula", prompt: `Write the formula for ${target_cell}`, intro: prompt, table: asset_ref, sheetName: sheet_name, targetCell: target_cell, functions: allowed_functions };
    }
    case "external_proof": {
      const { instruction, checklist = [], evidence_kinds } = interaction.public;
      record([]);
      // Files and screenshots need an upload service, which doesn't exist yet.
      const evidence = (["text", "url"] as const).filter((kind) => evidence_kinds.includes(kind));
      return { ...base, type: "proof", prompt: "Show your work", intro: instruction, checklist, evidence };
    }
    case "choice": {
      const { prompt, options } = interaction.public;
      record(options.map((option) => option.option_id));
      return { ...base, type: "multiple-choice", prompt, options: options.map((option) => option.text), correctIndex: -1 };
    }
  }
}

// Reshapes the server's lesson into the lesson screen's own model: reading
// steps become screens, and graded steps that follow one another become one
// quiz. Step and question ids are the server's step ids, so what the screen
// finishes can be reported back.
export function mapLesson(tileId: string, payload: StepLesson): { lesson: Lesson; interactions: Interactions } {
  const interactions: Interactions = {};
  const activities: Activity[] = [];

  for (const step of payload.steps) {
    const question = toQuestion(step, interactions);
    const last = activities.at(-1);

    if (!question) {
      activities.push({ id: step.step_id, type: "article", content: toArticle(step) });
    } else if (last?.type === "quiz") {
      last.content.questions.push(question);
    } else {
      activities.push({ id: step.step_id, type: "quiz", content: { title: "Check what you’ve learned", intro: "A few quick questions on what you just read.", questions: [question] } });
    }
  }

  const { tile_version_id: version, scenario_registry_hash: registry } = payload;
  return {
    interactions,
    lesson: {
      id: tileId,
      title: payload.title,
      assetPath: version && registry ? `tiles/${encodeURIComponent(tileId)}/versions/${version}/assets/${registry}` : undefined,
      concepts: [{ id: tileId, title: payload.title, activities }],
      completion: { eyebrow: "Lesson complete", title: "Lesson complete", body: `You finished ${payload.title}.` },
    },
  };
}
