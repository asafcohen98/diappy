import { addDays, daysBetween, type Day } from "./dates.ts";

/** A count someone gave us, and the day it was true. */
export type Stock = { count: number; asOf: Day };

const MIN_RATE = 2;
const MAX_RATE = 14;
/** How far one answer moves the rate. Tune against pilot data (task 28). */
const LEARNING = 0.4;

export const stockOn = (s: Stock, perDay: number, day: Day): number =>
  Math.max(0, Math.round(s.count - perDay * Math.max(0, daysBetween(s.asOf, day))));

export const daysLeft = (count: number, perDay: number): number => Math.floor(count / perDay);

export const runsOutBefore = (count: number, perDay: number, from: Day, delivery: Day): boolean =>
  daysLeft(count, perDay) < daysBetween(from, delivery);

/** Learn the household's real pace from a new count. Guesses are rough, so one answer never takes over. */
export function learnRate(previous: Stock, perDay: number, reported: Stock): number {
  const days = daysBetween(previous.asOf, reported.asOf);
  if (days < 1) return perDay;
  const seen = (previous.count - reported.count) / days;
  const next = perDay + (seen - perDay) * LEARNING;
  return Math.min(MAX_RATE, Math.max(MIN_RATE, Math.round(next * 10) / 10));
}

export type Bar = { day: Day; count: number; isDelivery: boolean };

export function timeline(
  count: number,
  perDay: number,
  from: Day,
  delivery: Day | null,
  units: number,
  length = 14,
): Bar[] {
  let left = count;
  return Array.from({ length }, (_, i) => {
    const day = addDays(from, i);
    const isDelivery = day === delivery;
    if (isDelivery) left += units;
    const bar = { day, count: Math.max(0, Math.round(left)), isDelivery };
    left = Math.max(0, left - perDay);
    return bar;
  });
}
