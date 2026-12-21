import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { View } from "react-native";
import { nextSize, PACK_SIZE } from "@/core/catalog";
import { addDays } from "@/core/dates";
import { deliveryOptions, isLocked, lockDay, type Box } from "@/core/household";
import { SAMPLES } from "@/core/samples";
import { dayName, shortDate } from "@/lib/format";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { Choices, Row, Stepper } from "@/ui/controls";
import { Screen, ScreenTitle, Section } from "@/ui/screen";
import { Text } from "@/ui/text";

export default function BoxScreen() {
  const { box, size, perDay } = useHousehold();
  const { today, updateBox } = useHouseholdStore();
  const units = box.packs * PACK_SIZE;
  const days = [...new Set([box.date, ...deliveryOptions(addDays(today, 2))])].sort().slice(0, 4);
  const samples = SAMPLES.filter((s) => box.samples.includes(s.id)).map((s) => s.title);
  const next = nextSize(size);

  return (
    <Screen
      inTabs
      footer={
        <>
          <View className="flex-row items-baseline justify-between">
            <Text>סך הכול</Text>
            <Text variant="heading">[מחיר]</Text>
          </View>
          <Button variant="outline" size="lg" onPress={() => updateBox({ skipped: !box.skipped })}>
            {box.skipped ? "להחזיר את הקופסה" : "לדלג על הקופסה הזו"}
          </Button>
          <Text variant="label" tone="muted" className="text-center">
            {footnote(box, today)}
          </Text>
        </>
      }
    >
      <ScreenTitle
        title={box.skipped ? "דילגתם על הקופסה" : `מגיעה ביום ${dayName(box.date)}`}
        detail={box.skipped ? "הקופסה הבאה תתוכנן אחריה" : `${shortDate(box.date)}, בין 17:00 ל־21:00`}
      />
      <Choices
        label="יום משלוח"
        value={box.skipped ? null : box.date}
        onChange={(date) => updateBox({ date, skipped: false })}
        options={days.map((d) => ({ value: d, title: shortDate(d), caption: dayName(d) }))}
      />
      {!box.skipped && (
        <Section title="מה בפנים">
          <Row
            title={`טיטולים, מידה ${size}`}
            detail={`${units} יחידות, ל־${Math.floor(units / perDay)} ימים${next ? mixedSizes(box, next) : ""}`}
          >
            <Stepper
              value={box.packs}
              min={1}
              max={8}
              less="פחות חבילה"
              more="עוד חבילה"
              onChange={(packs) => updateBox({ packs, packsInNextSize: Math.min(packs, box.packsInNextSize) })}
            >
              <Text variant="strong">{box.packs}</Text>
            </Stepper>
          </Row>
          <Row title="מגבונים" detail={box.wipes ? "3 חבילות, קבוע" : "לא בקופסה"}>
            <Button variant="outline" size="md" onPress={() => updateBox({ wipes: !box.wipes })}>
              {box.wipes ? "להוציא" : "להוסיף"}
            </Button>
          </Row>
          <Row title="2 דוגמיות" detail={samples.join(", ") || "עוד לא נבחרו"}>
            <Button variant="outline" size="md" onPress={() => router.navigate("/samples")}>
              להחליף
            </Button>
          </Row>
        </Section>
      )}
    </Screen>
  );
}

function mixedSizes({ packs, packsInNextSize }: Box, next: number): string {
  if (packsInNextSize === 0) return "";
  const amount = packsInNextSize === packs ? "הכול" : packsInNextSize === 1 ? "חבילה אחת" : `${packsInNextSize} חבילות`;
  return `. ${amount} במידה ${next}`;
}

function footnote(box: Box, today: string): string {
  if (box.skipped) return "לא נחייב על קופסה שדילגתם עליה.";
  if (isLocked(box.date, today)) return "הקופסה כבר ננעלה. שינויים חדשים יאושרו מולנו.";
  return `השינויים נשמרים לבד. הקופסה ננעלת ביום ${dayName(lockDay(box.date))} ב־20:00.`;
}
