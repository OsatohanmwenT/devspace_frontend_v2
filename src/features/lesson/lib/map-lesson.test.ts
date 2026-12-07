import { describe, expect, it } from "vitest";
import type { Step } from "../backend-types";
import { buildLessonFlow, serverStepId } from "./lesson-flow";
import { mapLesson } from "./map-lesson";

const reading = (id: string, blocks: Step["blocks"], lede?: string): Step => ({ step_id: id, required: true, title: id, lede, blocks });
const check = (id: string): Step => ({
  step_id: id,
  required: true,
  title: id,
  blocks: [],
  interaction: { type: "choice", interaction_id: `ix-${id}`, public: { prompt: `Q ${id}`, selection: "single", options: [{ option_id: "a", text: "A" }, { option_id: "b", text: "B" }] } },
});

describe("mapLesson", () => {
  it("keeps a reading step's blocks in order, and its words for narration", () => {
    const blocks: Step["blocks"] = [
      { type: "prose", text: "Opening." },
      { type: "process_flow", nodes: [{ id: "a", label: "A" }], edges: [] },
      { type: "prose", role: "takeaway", text: "Remember this." },
      { type: "up_next", title: "Next" },
    ];
    const { lesson } = mapLesson("t", { title: "T", steps: [{ ...reading("r", blocks, "Lede."), eyebrow: "Learn" }] });

    const [article] = lesson.concepts[0].activities;
    expect(article.type === "article" && article.content).toEqual({
      eyebrow: "Learn",
      title: "r",
      intro: "Lede.",
      sections: [{ title: "", body: "Opening." }, { title: "", body: "Remember this." }],
      blocks,
    });
  });

  it("turns a classify step into a sort, keeping item and bucket ids", () => {
    const classify: Step = {
      ...reading("c", []),
      interaction: {
        type: "classify",
        interaction_id: "ix-c",
        public: { prompt: "Sort", items: [{ item_id: "i1", text: "One" }], buckets: [{ bucket_id: "yes", label: "Yes" }, { bucket_id: "no", label: "No" }] },
      },
    };
    const { lesson, interactions } = mapLesson("t", { title: "T", steps: [classify] });

    const [quiz] = lesson.concepts[0].activities;
    expect(quiz.type === "quiz" && quiz.content.questions[0]).toMatchObject({ type: "classify", items: ["One"], buckets: ["Yes", "No"] });
    expect(interactions.c).toEqual({ type: "classify", interactionId: "ix-c", optionIds: ["i1"], bucketIds: ["yes", "no"] });
  });

  it("knows where assets come from only when the version and registry are given", () => {
    expect(mapLesson("t 1", { title: "T", steps: [] }).lesson.assetPath).toBeUndefined();
    expect(mapLesson("t 1", { title: "T", steps: [], tile_version_id: "v", scenario_registry_hash: "h" }).lesson.assetPath).toBe("tiles/t%201/versions/v/assets/h");
  });

  it("turns graded steps that follow one another into one quiz, keeping step ids", () => {
    const { lesson, interactions } = mapLesson("t", { title: "T", steps: [reading("r", []), check("c1"), check("c2")] });

    const [, quiz] = lesson.concepts[0].activities;
    expect(quiz.type === "quiz" && quiz.content.questions.map((question) => question.id)).toEqual(["c1", "c2"]);
    expect(interactions.c2).toEqual({ type: "choice", interactionId: "ix-c2", optionIds: ["a", "b"] });
  });

  it("never claims to know the right option", () => {
    const { lesson } = mapLesson("t", { title: "T", steps: [check("c1")] });
    const [quiz] = lesson.concepts[0].activities;

    expect(quiz.type === "quiz" && quiz.content.questions[0]).toMatchObject({ correctIndex: -1, options: ["A", "B"] });
  });

  it("plays through the original flow, one server step per reading or question screen", () => {
    const { lesson } = mapLesson("t", { title: "T", steps: [reading("r", []), check("c1"), check("c2"), check("c3")] });

    expect(buildLessonFlow(lesson).map(serverStepId)).toEqual(["r", null, "c1", "c2", "c3", null]);
  });
});
