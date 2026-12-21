---
name: box-economics
description: Answer questions about Diappy pricing, margin, box size or delivery cadence. Use when a cost changes or a price is being decided.
---

1. Run `npm run economics`. The model is `src/core/economics.ts`, the inputs are `data/economics.json`.
2. For a what-if, change a copy of the scenario, not the original. Edit the original only for a real quote, and move that field into `verified` with its source.
3. Answer with the money left per box and the premium over the store price. The premium is the question the whole business rests on.
4. Say which inputs are still guesses and which one moves the answer most. Shipping is a fixed cost, so box size usually matters more than unit prices.
