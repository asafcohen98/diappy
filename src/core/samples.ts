/** Placeholder list. Task 16 picks the real six and checks their approvals. */
export const SAMPLES = [
  { id: "spoon", title: "כפית סיליקון", detail: "לטעימות הראשונות" },
  { id: "night", title: "טיטול לילה", detail: "ליותר שעות ברצף" },
  { id: "bib", title: "סינר עם כיס", detail: "לשלב האוכל" },
  { id: "cream", title: "משחת החתלה", detail: "מיכל נסיעות" },
];
export const SAMPLES_PER_BOX = 2;

/** Picking one too many drops the oldest pick. */
export const toggleSample = (picked: string[], id: string): string[] =>
  picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id].slice(-SAMPLES_PER_BOX);
