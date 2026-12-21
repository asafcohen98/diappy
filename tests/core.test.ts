import assert from "node:assert/strict";
import { test } from "node:test";
import { gramsToNextSize, nextSize, sizeForWeight } from "../src/core/catalog.ts";
import { addDays, ageInMonths } from "../src/core/dates.ts";
import { boxEconomics } from "../src/core/economics.ts";
import { daysLeft, learnRate, runsOutBefore, timeline } from "../src/core/forecast.ts";
import {
  advance,
  createHousehold,
  deliveryOptions,
  isDeliveryDay,
  isLocked,
  reportStock,
} from "../src/core/household.ts";
import { toggleSample } from "../src/core/samples.ts";

const MON = "2026-12-21";
const child = { nickname: "נועם", birthMonth: "2026-05", weightKg: 8.4 };

test("size boundaries belong to the larger size", () => {
  assert.equal(sizeForWeight(8.9), 3);
  assert.equal(sizeForWeight(9), 4);
  assert.equal(gramsToNextSize(8.4), 600);
  assert.equal(gramsToNextSize(13), null);
});
test("dates cross months and count age by month", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(ageInMonths("2026-05", MON), 7);
});
test("knows when stock ends before the box", () => {
  assert.equal(daysLeft(38, 6), 6);
  assert.equal(runsOutBefore(38, 6, MON, "2026-12-24"), false);
  assert.equal(runsOutBefore(8, 6, MON, "2026-12-24"), true);
});
test("timeline adds the box on its day and never goes below zero", () => {
  const bars = timeline(8, 6, MON, "2026-12-24", 80);
  assert.equal(bars.length, 14);
  assert.deepEqual(
    bars.slice(0, 4).map((b) => b.count),
    [8, 2, 0, 80],
  );
  assert.equal(bars[3]?.isDelivery, true);
});
test("one report nudges the rate, a same-day correction does not", () => {
  const before = { count: 60, asOf: MON };
  assert.equal(learnRate(before, 6, { count: 20, asOf: addDays(MON, 5) }), 6.8);
  assert.equal(learnRate(before, 6, { count: 10, asOf: MON }), 6);
  assert.ok(learnRate({ count: 400, asOf: MON }, 6, { count: 0, asOf: addDays(MON, 1) }) <= 14);
});
test("never delivers on Friday or Saturday", () => {
  const days = deliveryOptions("2026-12-24", 6);
  assert.deepEqual(days.slice(0, 2), ["2026-12-24", "2026-12-27"]);
  assert.ok(days.every(isDeliveryDay));
});
test("advance receives a box once and plans the next", () => {
  const h = createHousehold(child, 2, MON);
  assert.equal(h.box.date, "2026-12-24");
  const later = advance(h, "2026-12-25");
  assert.deepEqual(later.stock, { count: 38 - 18 + 80, asOf: "2026-12-24" });
  assert.equal(later.box.date, "2027-01-07");
  assert.deepEqual(advance(later, "2026-12-25"), later);
});
test("skipped and paused boxes add nothing", () => {
  const h = createHousehold(child, 2, MON);
  assert.equal(advance({ ...h, box: { ...h.box, skipped: true } }, "2026-12-25").stock.count, 20);
  assert.equal(advance({ ...h, paused: true }, "2027-02-01").box.date, "2026-12-24");
});
test("reporting stock replaces the count", () => {
  assert.equal(reportStock(createHousehold(child, 2, MON), 14, MON).stock.count, 14);
});
test("break-even price really breaks even", () => {
  const i = {
    priceInclVat: 189,
    vat: 0.18,
    diapers: 80,
    diaperCost: 0.8644,
    wipesPacks: 3,
    wipesCost: 5,
    samples: 6,
    packaging: 18,
    packing: 8,
    shipping: 30,
    paymentFee: 0.015,
  };
  const r = { diaper: 1.02, wipesPack: 7 };
  const e = boxEconomics(i, r);
  assert.ok(Math.abs(e.margin - 11.2) < 0.1);
  assert.ok(Math.abs(boxEconomics({ ...i, priceInclVat: e.breakEvenPrice }, r).margin) < 1e-9);
});
test("the largest size has no next one", () => {
  assert.equal(nextSize(4), 5);
  assert.equal(nextSize(5), null);
});
test("a box locks two days before", () => {
  assert.equal(isLocked("2026-12-24", "2026-12-22"), false);
  assert.equal(isLocked("2026-12-24", "2026-12-23"), true);
});
test("a third sample replaces the first", () => {
  assert.deepEqual(toggleSample(["spoon", "night"], "bib"), ["night", "bib"]);
  assert.deepEqual(toggleSample(["spoon", "night"], "spoon"), ["night"]);
});
