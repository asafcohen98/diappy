import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/ui/text";

const EDGE = 24;

type Props = {
  children: ReactNode;
  /** Stays at the bottom when the content is short. */
  footer?: ReactNode;
  /** Full-width area above the content that also fills the status bar. */
  header?: ReactNode;
  /** The tab bar already covers the bottom safe area. */
  inTabs?: boolean;
  className?: string;
};

export function Screen({ children, footer, header, inTabs = false, className = "bg-background" }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      className={`flex-1 ${className}`}
      contentContainerClassName="grow"
      contentInsetAdjustmentBehavior="never"
      keyboardShouldPersistTaps="handled"
    >
      {header}
      <View
        className="grow gap-6 px-6"
        style={{
          paddingTop: header ? EDGE : insets.top + EDGE,
          paddingBottom: (inTabs ? 0 : insets.bottom) + EDGE,
        }}
      >
        {children}
        {footer && <View className="mt-auto gap-3">{footer}</View>}
      </View>
    </ScrollView>
  );
}

export function ScreenTitle({ title, detail }: { title: string; detail?: string }) {
  return (
    <View className="gap-1.5">
      <Text variant="title">{title}</Text>
      {detail && <Text tone="muted">{detail}</Text>}
    </View>
  );
}

export function Section({ title, quiet = true, children }: { title: string; quiet?: boolean; children: ReactNode }) {
  return (
    <View className="gap-2">
      <Text variant={quiet ? "label" : "heading"} tone={quiet ? "muted" : "default"}>
        {title}
      </Text>
      {children}
    </View>
  );
}
