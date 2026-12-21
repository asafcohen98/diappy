---
name: supplier-outreach
description: Find, contact and compare Diappy suppliers for diapers, boxes, wipes and couriers. Use for drafting a message, recording a quote or comparing offers.
---

- **Draft:** start from the matching file in `ops/outreach/` and take dimensions from `packaging/spec.json`. Hebrew for Israeli suppliers, English for others. Never send it.
- **Record a quote:** update the row in `ops/suppliers.csv`: status (`to_contact`, `waiting`, `quoted`, `chosen`, `rejected`), minimum order, unit price before VAT, lead days, and in `source` who said it and when.
- **Compare:** put the offers side by side on total cost for one box, not unit price: include minimum order, tooling, shipping to Israel and customs. Name what is missing from each offer. Then update `data/economics.json` and run `npm run economics`.
- **New supplier:** verify it exists and does this work, with a link. Rows marked "ידע כללי, לאמת" were never checked.
- For diapers, ask for test reports first. Israel has an official standard, SI 818 part 2.
