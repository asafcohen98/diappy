import { Text as NativeText, type TextProps } from "react-native";
import type { VariantProps } from "tailwind-variants";
import { tv } from "@/ui/tv";

const text = tv({
  variants: {
    variant: {
      display: "font-semibold text-display",
      hero: "font-semibold text-hero",
      title: "font-semibold text-title",
      heading: "font-semibold text-heading",
      body: "font-normal text-body",
      strong: "font-semibold text-body",
      label: "font-normal text-label",
      caption: "font-normal text-caption",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted",
      inverse: "text-inverse-foreground",
      "inverse-muted": "text-inverse-muted",
      highlight: "text-highlight-foreground",
    },
  },
  defaultVariants: { variant: "body", tone: "default" },
});

export type TextTone = NonNullable<VariantProps<typeof text>["tone"]>;
type Props = TextProps & VariantProps<typeof text>;

const HEADINGS = ["display", "hero", "title", "heading"];

export function Text({ variant = "body", tone, className, ...props }: Props) {
  return (
    <NativeText
      accessibilityRole={HEADINGS.includes(variant) ? "header" : undefined}
      className={text({ variant, tone, className })}
      {...props}
    />
  );
}
