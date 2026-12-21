export type Size = 1 | 2 | 3 | 4 | 5;

/** ASSUMPTION until task 13: ranges and rates must come from the diaper we actually buy. */
export const SIZES: Record<Size, { fromKg: number; perDay: number }> = {
  1: { fromKg: 0, perDay: 9 },
  2: { fromKg: 4, perDay: 7 },
  3: { fromKg: 6, perDay: 6 },
  4: { fromKg: 9, perDay: 5 },
  5: { fromKg: 12, perDay: 5 },
};

/** Real packs in Israel hold about 40 in size 3 (docs/research.md). The packaging sheets still assume 28. */
export const PACK_SIZE = 40;

export type CadenceWeeks = 2 | 4;
export const DEFAULT_PACKS: Record<CadenceWeeks, number> = { 2: 2, 4: 4 };

export function sizeForWeight(kg: number): Size {
  const fits = ([5, 4, 3, 2, 1] as const).find((s) => kg >= SIZES[s].fromKg);
  return fits ?? 1;
}

export const nextSize = (size: Size): Size | null => (size === 5 ? null : ((size + 1) as Size));

/** Grams until the next size, or null at the largest. */
export function gramsToNextSize(kg: number): number | null {
  const next = nextSize(sizeForWeight(kg));
  return next && Math.round((SIZES[next].fromKg - kg) * 1000);
}
