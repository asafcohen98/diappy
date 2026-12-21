export default {
  printWidth: 120,
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./src/global.css",
  tailwindAttributes: ["contentContainerClassName", "colorClassName"],
  tailwindFunctions: ["tv"],
};
