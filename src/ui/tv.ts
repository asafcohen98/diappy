import { createTV } from "tailwind-variants/config";

/** Tells the class merger that these are text sizes. Otherwise it reads `text-title` as a color and drops one. */
export const TEXT_SIZES = ["display", "hero", "title", "heading", "body", "label", "caption"];

export const tv = createTV({ twMergeConfig: { extend: { theme: { text: TEXT_SIZES } } } });
