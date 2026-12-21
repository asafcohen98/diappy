import { weekday, type Day } from "@/core/dates";

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
export const MONTHS = [
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר",
];

export const dayName = (d: Day): string => DAYS[weekday(d)] ?? "";
export const shortDate = (d: Day): string => `${Number(d.slice(8, 10))}.${Number(d.slice(5, 7))}`;
export const monthName = (month: string): string =>
  `${MONTHS[Number(month.slice(5, 7)) - 1] ?? ""} ${month.slice(0, 4)}`;

export function countDays(n: number): string {
  if (n <= 0) return "נגמר";
  if (n === 1) return "יום אחד";
  if (n === 2) return "יומיים";
  return `${n} ימים`;
}

export function age(months: number): string {
  if (months < 1) return "פחות מחודש";
  if (months === 1) return "חודש";
  if (months === 2) return "חודשיים";
  if (months < 24) return `${months} חודשים`;
  return "מעל שנתיים";
}
