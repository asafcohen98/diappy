import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { useState } from "react";
import { View } from "react-native";
import { WeightStepper } from "@/components/weight-stepper";
import { nextSize, SIZES, sizeForWeight } from "@/core/catalog";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { BackButton, Choices } from "@/ui/controls";
import { Screen, ScreenTitle, Section } from "@/ui/screen";
import { Text } from "@/ui/text";

type Fit = "ok" | "tight" | "leak";

export default function SizeScreen() {
  const { child, size, box } = useHousehold();
  const { update, updateBox } = useHouseholdStore();
  const [fit, setFit] = useState<Fit | null>(null);
  const next = nextSize(size);

  if (next === null) {
    return (
      <Screen>
        <BackButton onPress={() => router.back()} />
        <ScreenTitle title="זו המידה הגדולה ביותר" />
        <Section title="משקל עדכני">
          <WeightStepper
            value={child.weightKg}
            onChange={(weightKg) => update((h) => ({ ...h, child: { ...h.child, weightKg } }))}
          />
        </Section>
      </Screen>
    );
  }

  const from = SIZES[size].fromKg;
  const progress = Math.min(1, Math.max(0, (child.weightKg - from) / (SIZES[next].fromKg - from)));
  const advice: Record<Fit, { title: string; detail: string; packsInNextSize: number }> = {
    ok: { title: "נשארים במידה הזו", detail: "נשאל שוב לפני הקופסה הבאה.", packsInNextSize: 0 },
    tight: {
      title: `עוברים למידה ${next}`,
      detail: "לחץ במותן או ברגליים הוא סימן שהגיע הזמן.",
      packsInNextSize: box.packs,
    },
    leak: {
      title: `כדאי לנסות מידה ${next}`,
      detail: "נשלח חלק מהחבילות בכל מידה.",
      packsInNextSize: Math.ceil(box.packs / 2),
    },
  };
  const chosen = fit && advice[fit];

  const save = () => {
    if (chosen) updateBox({ packsInNextSize: chosen.packsInNextSize });
    router.dismissTo("/box");
  };

  return (
    <Screen
      footer={
        <Button size="lg" isDisabled={!chosen} onPress={save}>
          לעדכן את הקופסה
        </Button>
      }
    >
      <BackButton onPress={() => router.back()} />
      <ScreenTitle
        title={sizeForWeight(child.weightKg) > size ? `הגיע הזמן למידה ${next}` : `מתקרבים למידה ${next}`}
        detail={`מידה ${next} מתחילה ב־${SIZES[next].fromKg} ק״ג.`}
      />
      <Section title="משקל עדכני">
        <WeightStepper
          value={child.weightKg}
          onChange={(weightKg) => update((h) => ({ ...h, child: { ...h.child, weightKg } }))}
        />
        <View className="flex-row items-center gap-3">
          <Text variant="strong">{size}</Text>
          <View className="h-4 flex-1 overflow-hidden rounded-full border border-control">
            <View className="h-full bg-foreground" style={{ width: `${progress * 100}%` }} />
          </View>
          <Text variant="strong">{next}</Text>
        </View>
      </Section>
      <Section title="איך הטיטול יושב עכשיו?" quiet={false}>
        <Choices<Fit>
          label="איך הטיטול יושב"
          value={fit}
          onChange={setFit}
          options={[
            { value: "ok", title: "בול" },
            { value: "tight", title: "לוחץ" },
            { value: "leak", title: "דולף" },
          ]}
        />
      </Section>
      {chosen && (
        <View accessibilityLiveRegion="polite" className="gap-1 rounded-3xl bg-surface px-5 py-4">
          <Text variant="heading">{chosen.title}</Text>
          <Text tone="muted">{chosen.detail}</Text>
        </View>
      )}
    </Screen>
  );
}
