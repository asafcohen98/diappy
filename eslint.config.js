const { defineConfig } = require("eslint/config");
const expo = require("eslint-config-expo/flat");

const RAW_COLOR = {
  selector: "Literal[value=/^#[0-9a-f]{3,8}$/i]",
  message: "Use a token from src/global.css.",
};
const ARBITRARY_CLASS = {
  selector: "JSXAttribute[name.name=/lassName$/] Literal[value=/-\\[/]",
  message: "No one-off values in classes. Add a token to src/global.css, or use the scale.",
};

module.exports = defineConfig([
  ...expo,
  { ignores: ["dist/*", "ios/*", "android/*", ".expo/*", "packaging/*", "design/*"] },
  {
    settings: {
      "import/resolver": { typescript: { project: "./tsconfig.json" } },
    },
  },
  { files: ["src/**/*.{ts,tsx}"], rules: { "@typescript-eslint/no-explicit-any": "error" } },
  {
    files: ["src/**/*.tsx"],
    ignores: ["src/ui/brand.tsx"],
    rules: {
      "no-restricted-syntax": ["error", RAW_COLOR, ARBITRARY_CLASS],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "react-native", importNames: ["StyleSheet"], message: "Style with classes and tokens." },
            { name: "react-native", importNames: ["Text"], message: "Use @/ui/text, which carries the font." },
          ],
        },
      ],
    },
  },
  { files: ["src/ui/text.tsx"], rules: { "no-restricted-imports": "off" } },
  {
    // The core runs in Node, in tests and later on the server.
    files: ["src/core/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ regex: "^(?!\\./)", message: "src/core depends on nothing outside itself." }] }],
    },
  },
]);
