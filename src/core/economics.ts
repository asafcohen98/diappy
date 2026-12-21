export type BoxInputs = {
  priceInclVat: number;
  vat: number;
  diapers: number;
  diaperCost: number;
  wipesPacks: number;
  wipesCost: number;
  samples: number;
  packaging: number;
  packing: number;
  shipping: number;
  paymentFee: number;
};
export type Retail = { diaper: number; wipesPack: number };

/** Costs exclude VAT, the customer price includes it. */
export function boxEconomics(i: BoxInputs, retail: Retail) {
  const revenue = i.priceInclVat / (1 + i.vat);
  const goods = i.diapers * i.diaperCost + i.wipesPacks * i.wipesCost + i.samples;
  const delivery = i.packaging + i.packing + i.shipping;
  const cost = goods + delivery + i.priceInclVat * i.paymentFee;
  const margin = revenue - cost;
  const inStore = i.diapers * retail.diaper + i.wipesPacks * retail.wipesPack;
  return {
    revenue,
    goods,
    delivery,
    cost,
    margin,
    marginShare: margin / revenue,
    breakEvenPrice: (goods + delivery) / (1 / (1 + i.vat) - i.paymentFee),
    inStore,
    premium: i.priceInclVat / inStore - 1,
  };
}
