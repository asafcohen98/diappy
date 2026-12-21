/** Calendar days as "YYYY-MM-DD", so nothing shifts with the clock or the time zone. */
export type Day = string;

const toMs = (d: Day) => Date.parse(`${d}T12:00:00Z`);

export const addDays = (d: Day, n: number): Day => new Date(toMs(d) + n * 86_400_000).toISOString().slice(0, 10);
export const daysBetween = (from: Day, to: Day): number => Math.round((toMs(to) - toMs(from)) / 86_400_000);
/** 0 is Sunday. */
export const weekday = (d: Day): number => new Date(toMs(d)).getUTCDay();
export const today = (now = new Date()): Day =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

/** Whole months from a birth month ("YYYY-MM") to a day. */
export function ageInMonths(birthMonth: string, on: Day): number {
  const [by = 0, bm = 1] = birthMonth.split("-").map(Number);
  const [y = 0, m = 1] = on.split("-").map(Number);
  return Math.max(0, (y - by) * 12 + (m - bm));
}
