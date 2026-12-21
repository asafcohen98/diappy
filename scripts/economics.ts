import { readFileSync } from "node:fs";
import { boxEconomics, type BoxInputs, type Retail } from "../src/core/economics.ts";

type File = {
  retail: Retail;
  scenarios: Record<string, BoxInputs>;
  ownLabel: { minimumOrder: number; households: number; diapersPerDay: number };
};
const f = JSON.parse(readFileSync(new URL("../data/economics.json", import.meta.url), "utf8")) as File;

const pct = (n: number) => `${Math.round(n * 100)}%`;
console.table(
  Object.fromEntries(
    Object.entries(f.scenarios).map(([name, i]) => {
      const e = boxEconomics(i, f.retail);
      return [
        name,
        {
          price: i.priceInclVat,
          "cost ex VAT": +e.cost.toFixed(1),
          "left per box": +e.margin.toFixed(1),
          margin: pct(e.marginShare),
          "break-even price": Math.ceil(e.breakEvenPrice),
          "same in store": Math.round(e.inStore),
          premium: pct(e.premium),
        },
      ];
    }),
  ),
);
const o = f.ownLabel;
console.log(
  `Own label: one minimum order of ${o.minimumOrder.toLocaleString("en")} lasts ${(o.minimumOrder / (o.households * o.diapersPerDay * 30.4)).toFixed(1)} months at ${o.households} households.`,
);
