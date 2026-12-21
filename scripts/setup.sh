#!/usr/bin/env bash
# Run once on a new clone that has no dependencies in package.json yet. `expo install` picks the versions that
# belong to the SDK and writes them down. Afterwards a plain `npm install` is enough, and this file can go.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d .git ] || git init

# Expo Go on the phone opens one SDK only. If the one from the store is older: EXPO_SDK=57 npm run setup
npm install "expo@~${EXPO_SDK:-58}.0.0"

# App
npx expo install react react-native expo-router expo-font expo-splash-screen expo-status-bar expo-localization \
  expo-sqlite expo-linking expo-constants react-native-screens react-native-safe-area-context \
  react-native-svg react-native-gesture-handler react-native-reanimated react-native-worklets \
  @expo-google-fonts/ibm-plex-sans-hebrew

# Design system
npm install "heroui-native@^1.1.2" uniwind "tailwindcss@^4" "tailwind-variants@^4.0.2" "tailwind-merge@^3.4.0"

# State
npm install "zustand@^5" "zod@^4"

# Tools
npx expo install typescript @types/react eslint eslint-config-expo -- --save-dev
npm install --save-dev @types/node prettier prettier-plugin-tailwindcss husky lint-staged

# Bundles the whole app once. This proves every import resolves, and writes the class name types that `tsc` needs.
npx expo export --platform ios --output-dir dist

npm run format
npx expo-doctor || true
npm run check
echo "Ready. Next: npm start, then scan the code with your phone"
