import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { View } from "react-native";
import { OnboardingBar } from "@/components/onboarding-bar";
import { DEFAULT_PACKS, PACK_SIZE, type CadenceWeeks } from "@/core/catalog";
import { dayName, shortDate } from "@/lib/format";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { Character } from "@/ui/brand";
import { BackButton, Choices } from "@/ui/controls";
import { Screen, ScreenTitle, Section } from "@/ui/screen";
import { Text } from "@/ui/text";

const CADENCES: Record<CadenceWeeks, { title: string; every: string; why: string }> = {
  2: { title: "שבועיים", every: "כל שבועיים", why: "קופסה קטנה שלא תופסת חצי מחסן" },
  4: { title: "4 שבועות", every: "כל 4 שבועות", why: "פחות משלוחים, יותר מקום בארון" },
};

/** The second onboarding step, and later the way to change the plan from the account. */
export default function Plan() {
  const { child, size, cadenceWeeks, box } = useHousehold();
  const { onboarded, update, finishOnboarding } = useHouseholdStore();
  const cadence = CADENCES[cadenceWeeks];

  const setCadence = (weeks: CadenceWeeks) =>
    update((h) => ({ ...h, cadenceWeeks: weeks, box: { ...h.box, packs: DEFAULT_PACKS[weeks], packsInNextSize: 0 } }));
  const finish = () => {
    finishOnboarding();
    router.dismissTo("/");
  };

  return (
    <Screen
      footer={
        <>
          <View className="flex-row items-baseline justify-between">
            <Text>לקופסה</Text>
            <Text variant="heading">[מחיר]</Text>
          </View>
          <Button size="lg" onPress={onboarded ? () => router.back() : finish}>
            {onboarded ? "סיום" : "מעבר לתשלום"}
          </Button>
          <Text variant="label" tone="muted" className="text-center">
            אפשר לדלג, להקפיא ולבטל מתוך האפליקציה
          </Text>
        </>
      }
    >
      {onboarded ? (
        <BackButton onPress={() => router.back()} />
      ) : (
        <OnboardingBar step={2} onBack={() => router.replace("/profile")} />
      )}
      <ScreenTitle
        title={`המנוי של ${child.nickname}`}
        detail={`הקופסה ${onboarded ? "הבאה" : "הראשונה"} מגיעה ביום ${dayName(box.date)}, ${shortDate(box.date)}.`}
      />
      <View className="gap-1 rounded-3xl bg-inverse p-5">
        <View className="mb-4 flex-row items-center justify-between">
          <Text variant="strong" tone="inverse">{`${child.nickname}, מידה ${size}`}</Text>
          <Character mood="calmOnDark" size={40} />
        </View>
        <Text variant="display" tone="inverse">
          {DEFAULT_PACKS[cadenceWeeks] * PACK_SIZE}
        </Text>
        <Text tone="inverse-muted">{`טיטולים, ${cadence.every}`}</Text>
      </View>
      <Section title="כל כמה זמן">
        <Choices<CadenceWeeks>
          label="כל כמה זמן"
          value={cadenceWeeks}
          onChange={setCadence}
          options={[
            { value: 2, title: CADENCES[2].title },
            { value: 4, title: CADENCES[4].title },
          ]}
        />
        <Text tone="muted">{cadence.why}</Text>
      </Section>
    </Screen>
  );
}
