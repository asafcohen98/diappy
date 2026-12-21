import { DEFAULT_PACKS, PACK_SIZE, SIZES, sizeForWeight, type CadenceWeeks, type Size } from "./catalog.ts";
import { addDays, daysBetween, weekday, type Day } from "./dates.ts";
import { learnRate, stockOn, type Stock } from "./forecast.ts";

export type Box = {
  date: Day;
  packs: number;
  packsInNextSize: number;
  wipes: boolean;
  samples: string[];
  skipped: boolean;
};

export type Household = {
  /** A nickname is enough. We keep the birth month, never the full date. */
  child: { nickname: string; birthMonth: string; weightKg: number };
  size: Size;
  perDay: number;
  stock: Stock;
  cadenceWeeks: CadenceWeeks;
  box: Box;
  paused: boolean;
  whatsapp: boolean;
};

/** Sunday to Thursday evenings. */
export const isDeliveryDay = (d: Day): boolean => weekday(d) <= 4;
export function nextDeliveryDay(from: Day): Day {
  let d = from;
  while (!isDeliveryDay(d)) d = addDays(d, 1);
  return d;
}
export const deliveryOptions = (from: Day, count = 4): Day[] => {
  const out: Day[] = [];
  for (let d = nextDeliveryDay(from); out.length < count; d = nextDeliveryDay(addDays(d, 1))) out.push(d);
  return out;
};
/** Changes close two days before, at 20:00. */
export const lockDay = (delivery: Day): Day => addDays(delivery, -2);

export const isLocked = (delivery: Day, on: Day): boolean => on > lockDay(delivery);

export const boxUnits = (b: Box): number => (b.skipped ? 0 : b.packs * PACK_SIZE);

export function createHousehold(child: Household["child"], cadenceWeeks: CadenceWeeks, on: Day): Household {
  const size = sizeForWeight(child.weightKg);
  return {
    child,
    size,
    cadenceWeeks,
    perDay: SIZES[size].perDay,
    stock: { count: 38, asOf: on },
    box: {
      date: nextDeliveryDay(addDays(on, 3)),
      packs: DEFAULT_PACKS[cadenceWeeks],
      packsInNextSize: 0,
      wipes: true,
      samples: ["spoon", "night"],
      skipped: false,
    },
    paused: false,
    whatsapp: true,
  };
}

/** Bring a stored household up to today: use what was used, add boxes that arrived, plan the next one. */
export function advance(h: Household, on: Day): Household {
  let { stock, box } = h;
  if (!h.paused) {
    while (daysBetween(box.date, on) >= 0) {
      stock = { count: stockOn(stock, h.perDay, box.date) + boxUnits(box), asOf: box.date };
      box = {
        ...box,
        date: nextDeliveryDay(addDays(box.date, h.cadenceWeeks * 7)),
        packs: DEFAULT_PACKS[h.cadenceWeeks],
        packsInNextSize: 0,
        skipped: false,
      };
    }
  }
  return { ...h, stock, box };
}

export function reportStock(h: Household, count: number, on: Day): Household {
  const reported = { count, asOf: on };
  return { ...h, perDay: learnRate(h.stock, h.perDay, reported), stock: reported };
}
