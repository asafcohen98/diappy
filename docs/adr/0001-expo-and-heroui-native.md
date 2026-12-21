# 0001: Expo and HeroUI Native

Status: accepted, 22 December 2026. Replaces the web app.

## Why a phone app

The promise is a warning at the right moment. On an iPhone, a website can send notifications only after the parent adds it to the home screen, and it cannot offer a home screen widget. The waiting list and the pre-sale stay on the Framer page.

## What we use

| Need | Choice | Why |
|---|---|---|
| App | Expo SDK 58, React Native, TypeScript | One codebase for iOS and Android in the language Asaf knows. Widgets without Swift or Kotlin |
| Screens | Expo Router | Files are routes, links are typed |
| Components | HeroUI Native | The whole look comes from CSS variables, and it supports right to left |
| Styling | Uniwind, Tailwind 4 | What HeroUI Native is built on. One token file |
| State | Zustand, saved with `expo-sqlite/kv-store` | Small, reads synchronously, so no flash of the welcome screen |
| Saved data | Zod | A bad or old save is ignored instead of crashing |
| Logic | `src/core`, plain TypeScript | Runs in Node tests in under a second, and later on the server |
| Quality | Strict TypeScript, ESLint with our own rules, Prettier, Husky, CI | Lint enforces tokens and the boundary of `src/core` |

SDK 59 documentation exists, but 58 is what Expo's docs call latest and what HeroUI Native says it supports.

## Considered

- **Tamagui**: mature and strong on tokens, but with its own styling language and a compiler to look after.
- **gluestack, React Native Reusables**: components are copied into the repo. More freedom, and all of the upkeep is ours.
- **Unistyles**: excellent styling, no components.
- **Native tabs** (`expo-router/native-tabs`): stable, and gives the system look on iOS. We kept the JavaScript tab bar because it follows our layout direction and icons. Try the native one on a device in task 52.

## Costs

- HeroUI Native is young: 1.0 came out in March 2026, and 1.1.1 replaced its bottom sheet API. Screens use it directly only for buttons, fields and the slider; the rest goes through `src/ui`.
- We stay inside Expo Go so the app runs on a phone without Xcode, and use our own sheet instead of HeroUI's. Widgets (task 53) end this: they need a development build, made with Xcode or in the cloud with EAS.
- Every native change needs a new build, and releases go through store review.

## Not decided

- Server and accounts, task 26. Suggested: Supabase, because subscriptions, boxes and packing lists are relational. Read through TanStack Query then, not before.
- Payment, task 29. Must be a provider that charges Israeli cards on a schedule. Not checked yet.
