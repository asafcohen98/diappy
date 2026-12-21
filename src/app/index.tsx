import { Redirect, router } from "expo-router";
import { Button } from "heroui-native/button";
import { View } from "react-native";
import { useLightStatusBar } from "@/lib/use-light-status-bar";
import { useHouseholdStore } from "@/store/household-store";
import { Character, Wordmark } from "@/ui/brand";
import { Screen } from "@/ui/screen";
import { Text } from "@/ui/text";

/** The front door: members go straight home. */
export default function Index() {
  const onboarded = useHouseholdStore((s) => s.onboarded);
  return onboarded ? <Redirect href="/home" /> : <Welcome />;
}

function Welcome() {
  useLightStatusBar();
  return (
    <Screen
      className="bg-inverse"
      footer={
        <Button size="lg" className="bg-highlight" onPress={() => router.push("/profile")}>
          <Button.Label className="text-highlight-foreground">בואו נתחיל</Button.Label>
        </Button>
      }
    >
      <Wordmark width={124} />
      <View className="grow items-center justify-center py-6">
        <Character mood="calmOnDark" size={268} />
      </View>
      <View className="gap-3">
        <Text variant="hero" tone="inverse">
          טיטולים מגיעים רגע לפני שנגמרים
        </Text>
        <Text tone="inverse-muted">האפליקציה יודעת כמה נשאר בבית ושולחת קופסה בזמן. בלי לספור ובלי לזכור.</Text>
      </View>
    </Screen>
  );
}
