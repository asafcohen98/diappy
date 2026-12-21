# Diappy

Diaper subscription for parents in Tel Aviv: a phone app that predicts when diapers run out, and a premium box that arrives before that. This repo is the source of truth for the whole business: app, packaging, suppliers, tasks.

Two founders: Asaf (`asaf`, frontend engineer, TypeScript) and a partner (`partner`). Answer them in Hebrew. Code, commits and identifiers are in English; everything a customer reads is Hebrew, right to left.

## Start here

- What to do now: `npm run tasks`. Phases and gates: `docs/phases.md`.
- We are in phase 0, validation. Before building app features, check that they belong to an open task. If a request skips a phase gate, say so once, then do what is asked.
- Product and what already works: `docs/product.md`. Brand rules, read before any UI or copy: `docs/brand.md`. Why this stack: `docs/adr/0001-expo-and-heroui-native.md`.

## Commands

- `npm start`: opens in Expo Go on a phone. Asaf has no Xcode, so keep it working: no native module that Expo Go lacks. That rules out HeroUI's `BottomSheet`; use `src/ui/sheet.tsx`.
- `npm run check`: types, lint, tests, tasks. Run it before calling work done.
- `npm test`, `npm run tasks` and `npm run economics` need only Node, no install.

## Map

- `src/core`: pure logic. Imports nothing outside itself. Days are `"YYYY-MM-DD"` strings and "today" is always an argument. Every rule has a test in `tests/`.
- `src/app`: Expo Router routes and nothing else, because every file there becomes a screen. `(member)` needs a household, `(tabs)` has the tab bar.
- `src/components`: parts that know about Diappy. `src/ui`: parts that do not.
- `src/store`: the household on this phone. Task 27 puts a server behind it.
- `src/global.css`: all design tokens.
- `tasks/NNN.md`: one task each. Change status with `npm run tasks -- set <id> <status>`.
- `data/economics.json`: box costs. `packaging/spec.json`: box dimensions. `ops/`: suppliers and message drafts.

## Styling

- Use a HeroUI Native component first, imported from its own path (`heroui-native/button`). The root import pulls in native modules. Its API moves quickly, so read its current docs page before using a new one: `https://heroui.com/en/docs/native/components/<name>`.
- Change a look by changing a token in `src/global.css`, then by a variant in `src/ui`, and only then by classes on a screen. No raw colors, no `text-[13px]`, no `StyleSheet`; lint stops them. `style` is for values computed at runtime.
- All text goes through `Text` in `src/ui/text.tsx`.
- Right to left is forced in `app.json`. Use `ms`, `me`, `ps`, `pe`, `start` and `end`, never left or right.
- One accent, lilac (`highlight`). HeroUI's `accent` token is ink, for primary buttons.

## Rules

- Never invent a price, supplier, certification or measurement. Most numbers in `data/economics.json` and `src/core/catalog.ts` are guesses and say so. When a real one arrives, record its source and date.
- `[מחיר]` stays in the UI until the founders decide a price (task 8).
- Data about children: nickname, birth month, weight. Nothing more without a decision in `docs/decisions.md`.
- Cancelling must always work inside the app, without talking to anyone.
- Boxes are physical goods, so payment is by card or Apple Pay, never in-app purchase.
- Add packages with `npx expo install`, so versions fit the SDK.
- Files in `src/core`, `tests` and `scripts` import with explicit `.ts` and use only erasable TypeScript, because Node runs them directly. App files import through `@/` without an extension.
- Never send a message to a supplier or a parent. Draft it; the founders send it.

## Agent skills

### Issue tracker

One markdown file per task in `tasks/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default names, kept as a `Triage:` line in the task. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `CONTEXT.md` and `docs/adr/`. See `docs/agents/domain.md`.
