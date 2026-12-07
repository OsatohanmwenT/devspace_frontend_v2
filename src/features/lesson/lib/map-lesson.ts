import type { Activity, ArticleContent, Lesson, MultipleChoiceQuestion } from "~/types/lesson";
import type { Block, Step, StepLesson } from "../backend-types";

// For each question (keyed by its id, which is the step id), the server's
// interaction and the option ids behind the options on screen, in order.
export type Interactions = Record<string, { interactionId: string; optionIds: string[] }>;

const CALLOUT_TITLES = { info: "Good to know", tip: "Tip", warning: "Watch out", misconception: "Common mix-up" };

// A reading step as the lesson's article screen: text before the first heading
// opens the article, each heading starts a section, "up next" closes it.
function toArticle(step: Step): ArticleContent {
  const intro = step.lede ? [step.lede] : [];
  const article: ArticleContent = { title: step.title, intro: "", sections: [] };

  for (const block of step.blocks as Block[]) {
    const section = article.sections.at(-1);
    switch (block.type) {
      case "heading":
        article.sections.push({ title: block.text, body: "" });
        break;
      case "callout":
        article.sections.push({ title: CALLOUT_TITLES[block.tone], body: block.text });
        break;
      case "up_next":
        article.next = { title: block.title, body: block.text ?? "" };
        break;
      case "prose":
        if (!section) intro.push(block.text);
        else section.body = section.body ? `${section.body} ${block.text}` : block.text;
    }
  }

  article.intro = intro.join(" ");
  return article;
}

// A graded step as one question. The server never reveals the right option, so
// `correctIndex` is unknown (-1) and the answer is only ever judged by the server.
function toQuestion(step: Step, interactions: Interactions): MultipleChoiceQuestion | null {
  const interaction = step.interaction;
  if (!interaction) return null;

  interactions[step.step_id] = { interactionId: interaction.interaction_id, optionIds: interaction.public.options.map((option) => option.option_id) };
  return {
    id: step.step_id,
    type: "multiple-choice",
    prompt: interaction.public.prompt,
    options: interaction.public.options.map((option) => option.text),
    correctIndex: -1,
    explanation: "",
  };
}

// Reshapes the server's lesson into the lesson screen's own model: reading
// steps become articles, and graded steps that follow one another become one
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

  return {
    interactions,
    lesson: {
      id: tileId,
      title: payload.title,
      concepts: [{ id: tileId, title: payload.title, activities }],
      completion: { eyebrow: "Lesson complete", title: "Lesson complete", body: `You finished ${payload.title}.` },
    },
  };
}
