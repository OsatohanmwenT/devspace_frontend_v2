// When Devy carries the learner in from the roadmap, the lesson's intro has
// already played there, so the lesson opens straight away instead of showing
// its own "preparing" beat a second time.
let arriving: string | null = null;

export const announceArrival = (lessonId: string) => {
  arriving = lessonId;
};

export const isArriving = (lessonId: string) => arriving === lessonId;

export const clearArrival = () => {
  arriving = null;
};
