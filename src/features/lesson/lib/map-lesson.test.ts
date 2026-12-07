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
  it("turns a reading step into an article: opening text, then a section per heading", () => {
    const { lesson } = mapLesson("t", {
      title: "T",
      steps: [
        reading("r", [
          { type: "prose", text: "Opening." },
          { type: "heading", text: "First" },
          { type: "prose", text: "One." },
          { type: "prose", text: "Two." },
          { type: "up_next", title: "Next", text: "Soon" },
        ], "Lede."),
      ],
    });

    const [article] = lesson.concepts[0].activities;
    expect(article).toMatchObject({ id: "r", type: "article" });
    expect(article.type === "article" && article.content).toMatchObject({
      title: "r",
      intro: "Lede. Opening.",
      sections: [{ title: "First", body: "One. Two." }],
      next: { title: "Next", body: "Soon" },
    });
  });

  it("turns graded steps that follow one another into one quiz, keeping step ids", () => {
    const { lesson, interactions } = mapLesson("t", { title: "T", steps: [reading("r", []), check("c1"), check("c2")] });

    const [, quiz] = lesson.concepts[0].activities;
    expect(quiz.type === "quiz" && quiz.content.questions.map((question) => question.id)).toEqual(["c1", "c2"]);
    expect(interactions.c2).toEqual({ interactionId: "ix-c2", optionIds: ["a", "b"] });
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
