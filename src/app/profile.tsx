import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { Input } from "heroui-native/input";
import { Label } from "heroui-native/label";
import { Slider } from "heroui-native/slider";
import { TextField } from "heroui-native/text-field";
import { useState } from "react";
import { View } from "react-native";
import { MonthField } from "@/components/month-field";
import { OnboardingBar } from "@/components/onboarding-bar";
import { MAX_KG, MIN_KG, WeightStepper } from "@/components/weight-stepper";
import { SIZES, sizeForWeight } from "@/core/catalog";
import { createHousehold, type Household } from "@/core/household";
import { useHouseholdStore } from "@/store/household-store";
import { Screen, ScreenTitle, Section } from "@/ui/screen";
import { Text } from "@/ui/text";

const EMPTY: Household["child"] = { nickname: "", birthMonth: "", weightKg: 5 };

export default function Profile() {
  const { household, start, today } = useHouseholdStore();
  const [child, setChild] = useState(household?.child ?? EMPTY);
  const change = (part: Partial<Household["child"]>) => setChild((c) => ({ ...c, ...part }));
  const size = sizeForWeight(child.weightKg);
  const nickname = child.nickname.trim();

  const submit = () => {
    start(createHousehold({ ...child, nickname }, 2, today));
    router.replace("/plan");
  };

  return (
    <Screen
      footer={
        <Button size="lg" isDisabled={!nickname || !child.birthMonth} onPress={submit}>
          המשך
        </Button>
      }
    >
      <OnboardingBar step={1} onBack={() => router.back()} />
      <ScreenTitle title="למי הטיטולים?" detail="מכאן נחשב מידה וקצב שימוש." />
      <TextField>
        <Label>שם או כינוי</Label>
        <Input value={child.nickname} maxLength={20} onChangeText={(text) => change({ nickname: text })} />
      </TextField>
      <MonthField
        label="חודש לידה"
        value={child.birthMonth}
        today={today}
        onChange={(birthMonth) => change({ birthMonth })}
      />
      <Section title="משקל">
        <WeightStepper value={child.weightKg} onChange={(weightKg) => change({ weightKg })} />
        <Slider
          accessibilityLabel="משקל בקילוגרם"
          minValue={MIN_KG}
          maxValue={MAX_KG}
          step={0.1}
          value={child.weightKg}
          onChange={(value) => change({ weightKg: Array.isArray(value) ? (value[0] ?? child.weightKg) : value })}
        >
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb />
          </Slider.Track>
        </Slider>
      </Section>
      <View className="flex-row rounded-3xl bg-highlight px-5 py-4">
        <Fact label="המידה המתאימה" value={size} />
        <Fact label="קצב משוער" value={SIZES[size].perDay} unit="ביום" />
      </View>
    </Screen>
  );
}

function Fact({ label, value, unit }: { label: string; value: number; unit?: string }) {
  return (
    <View className="flex-1">
      <Text variant="label" tone="highlight">
        {label}
      </Text>
      <Text variant="hero" tone="highlight">
        {value}
        {unit && <Text tone="highlight"> {unit}</Text>}
      </Text>
    </View>
  );
}
