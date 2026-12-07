import type { Interactions } from "./map-lesson";
import type { Answer, BlankAnswer, ProofAnswer, TablePick } from "./question-state";

// What the server expects for an answer, by interaction type: the screen's
// indexes turned back into the server's ids.
export function toSubmission({ type, optionIds, bucketIds = [] }: Interactions[string], answer: Answer) {
  switch (type) {
    case "choice":
      return { selected: [optionIds[answer as number]] };
    case "classify":
      return { assignments: Object.fromEntries(optionIds.map((itemId, index) => [itemId, bucketIds[(answer as BlankAnswer)[index]!]])) };
    case "ordering":
      return { order: (answer as number[]).map((index) => optionIds[index]) };
    case "table_select":
      return { answers: Object.fromEntries(optionIds.map((taskId, index) => [taskId, target((answer as TablePick[])[index])])) };
    case "find_issues":
      return {
        flags: (answer as TablePick[]).map((flag) => ({ location: { ...flag.row, column: flag.column }, category_id: bucketIds[flag.category!] })),
      };
    case "formula_entry":
      return { formula: (answer as string).trim() };
    case "external_proof": {
      const { text, url } = answer as ProofAnswer;
      const evidence = [
        { kind: "text", value: text.trim() },
        { kind: "url", value: url.trim() },
      ];
      return { evidence: evidence.filter((item) => item.value), attested: true };
    }
  }
}

// Only the parts a task targets; the server rejects empty ones.
const target = ({ row, column }: TablePick) => ({ ...(row && { row }), ...(column && { column }) });
