import { Link } from "expo-router";
import { Button } from "heroui-native/button";
import { View } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { addDays, ageInMonths, daysBetween, type Day } from "@/core/dates";
import { daysLeft, timeline } from "@/core/forecast";
import { boxUnits, type Household } from "@/core/household";
import { age, countDays, dayName, shortDate } from "@/lib/format";
import { Wordmark } from "@/ui/brand";
import { Text } from "@/ui/text";

const LENGTH = 14;

type Props = { household: Household; count: number; today: Day; onReport: () => void };

export function ForecastPanel({ household: h, count, today, onReport }: Props) {
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const days = daysLeft(count, h.perDay);
  const delivery = h.paused || h.box.skipped ? null : h.box.date;
  const bars = timeline(count, h.perDay, today, delivery, boxUnits(h.box), LENGTH);
  const tallest = Math.max(...bars.map((b) => b.count), 1);

  return (
    <View className="gap-4 rounded-b-3xl bg-inverse px-6 pb-5" style={{ paddingTop: insets.top + 12 }}>
      <View className="min-h-11 flex-row items-center justify-between">
        <Link href="/account">
          <Text variant="strong" tone="inverse">
            {h.child.nickname}
            <Text tone="inverse-muted"> {age(ageInMonths(h.child.birthMonth, today))}</Text>
          </Text>
        </Link>
        <Wordmark />
      </View>
      <View>
        <Text tone="inverse-muted">{days > 0 ? "הטיטולים בבית יספיקו לעוד" : "לפי החישוב, המלאי בבית"}</Text>
        <Text variant="display" tone="inverse">
          {countDays(days)}
        </Text>
      </View>
      <View className="gap-2">
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={`תחזית לשבועיים. היום בערך ${count} טיטולים${delivery ? `, קופסה ביום ${dayName(delivery)}` : ""}`}
          className="h-40 flex-row items-end gap-1"
        >
          {bars.map((bar) => (
            <Animated.View
              key={bar.day}
              className={`flex-1 rounded-sm ${bar.isDelivery ? "bg-inverse-foreground" : "bg-highlight"}`}
              style={{
                height: `${Math.max(3, (bar.count / tallest) * 100)}%`,
                transitionProperty: "height",
                transitionDuration: reducedMotion ? 0 : 350,
              }}
            />
          ))}
        </View>
        <Axis today={today} delivery={delivery} />
      </View>
      <View className="flex-row items-center justify-between gap-3">
        <Text variant="label" tone="inverse-muted">{`בערך ${count} טיטולים`}</Text>
        <Button variant="outline" size="md" className="border-inverse-border" onPress={onReport}>
          <Button.Label className="text-inverse-foreground">לעדכן כמה נשאר</Button.Label>
        </Button>
      </View>
    </View>
  );
}

/** The delivery label sits under its bar, and gives way when it would cover the edges. */
function Axis({ today, delivery }: { today: Day; delivery: Day | null }) {
  const at = delivery ? daysBetween(today, delivery) : -1;
  const showDelivery = delivery !== null && at > 0 && at < 9;
  return (
    <View className="flex-row justify-between">
      <Text variant="caption" tone="inverse-muted">
        {showDelivery && at < 3 ? "" : "היום"}
      </Text>
      {showDelivery && (
        <Text
          variant="caption"
          tone="inverse"
          className="absolute font-semibold"
          style={{ start: `${(at / LENGTH) * 100}%` }}
        >
          {`${dayName(delivery)}, קופסה`}
        </Text>
      )}
      <Text variant="caption" tone="inverse-muted">
        {shortDate(addDays(today, LENGTH - 1))}
      </Text>
    </View>
  );
}
