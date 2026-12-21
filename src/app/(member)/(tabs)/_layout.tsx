import { Tabs } from "expo-router";
import { Icon } from "@/ui/icon";
import { Text } from "@/ui/text";

const TABS = [
  { name: "home", title: "בית" },
  { name: "box", title: "הקופסה" },
  { name: "samples", title: "דוגמיות" },
  { name: "account", title: "חשבון" },
] as const;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {TABS.map(({ name, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <Icon name={name} weight={focused ? 2.25 : 1.75} tone={focused ? "default" : "muted"} />
            ),
            tabBarLabel: ({ focused }) => (
              <Text variant="caption" tone={focused ? "default" : "muted"} className={focused ? "font-semibold" : ""}>
                {title}
              </Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
