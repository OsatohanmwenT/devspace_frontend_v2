// The backend's public lesson, as far as this player renders it. Shapes follow
// the authored block and step schemas; fields we do not show are left out.
export type Block =
  | { type: "prose"; block_id?: string; text: string }
  | { type: "heading"; block_id?: string; text: string; level?: 2 | 3 }
  | { type: "callout"; block_id?: string; tone: "info" | "tip" | "warning" | "misconception"; text: string }
  | { type: "up_next"; block_id?: string; title: string; text?: string };

// A question the server grades. The public part never contains the answer.
export type Interaction = {
  type: "choice";
  interaction_id: string;
  public: {
    prompt: string;
    options: { option_id: string; text: string }[];
    selection: "single" | "multiple";
  };
};

export type Step = {
  step_id: string;
  // Only required steps count towards completion.
  required: boolean;
  title: string;
  eyebrow?: string;
  lede?: string;
  blocks: Block[];
  interaction?: Interaction;
};

// The server's grade for one answer. Feedback is always null, so we show none.
export type Attempt = { attempt_id: string; correct: boolean | null };

export type StepLesson = { title: string; steps: Step[] };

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
