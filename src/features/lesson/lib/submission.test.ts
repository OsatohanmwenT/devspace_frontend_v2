import { describe, expect, it } from "vitest";
import examples from "~/contract/backend-examples.json";
import { toSubmission } from "./submission";

// The server's own examples, so the shapes can't drift from what it accepts.
const expected = examples.attempt_post_by_interaction_type;
const row = { where: { order_id: 101 }, occurrence: 0 };

describe("toSubmission", () => {
  it("sends an order as item ids", () => {
    expect(toSubmission({ type: "ordering", interactionId: "ix", optionIds: ["item_b", "item_a"] }, [1, 0])).toEqual(expected.ordering.submission);
  });

  it("sends each task's pick, without the screen-only row index", () => {
    const answer = [{ rowIndex: 0, row, column: "amount" }];
    expect(toSubmission({ type: "table_select", interactionId: "ix", optionIds: ["task_a"] }, answer)).toEqual(expected.table_select.submission);
  });

  it("sends a column pick as the column alone", () => {
    expect(toSubmission({ type: "table_select", interactionId: "ix", optionIds: ["t"] }, [{ column: "amount" }])).toEqual({ answers: { t: { column: "amount" } } });
  });

  it("sends each flag's cell and category id", () => {
    const answer = [{ rowIndex: 0, row, column: "amount", category: 1 }];
    expect(toSubmission({ type: "find_issues", interactionId: "ix", optionIds: [], bucketIds: ["other", "invalid"] }, answer)).toEqual(expected.find_issues.submission);
  });

  it("sends a sort as each item's bucket", () => {
    expect(toSubmission({ type: "classify", interactionId: "ix", optionIds: ["item_a"], bucketIds: ["bucket_a"] }, [0])).toEqual(expected.classify.submission);
  });
});

describe("toSubmission for graded-later work", () => {
  it("sends written work as its filled-in evidence, attested", () => {
    expect(toSubmission({ type: "external_proof", interactionId: "ix", optionIds: [] }, { text: " My case ", url: "", attested: true })).toEqual({
      evidence: [{ kind: "text", value: "My case" }],
      attested: true,
    });
  });
});
