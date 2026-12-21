import { View } from "react-native";
import { ageInMonths } from "@/core/dates";
import { SAMPLES, SAMPLES_PER_BOX, toggleSample } from "@/core/samples";
import { age } from "@/lib/format";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { OptionCard } from "@/ui/controls";
import { Screen, ScreenTitle } from "@/ui/screen";

export default function Samples() {
  const { child, box } = useHousehold();
  const { today, updateBox } = useHouseholdStore();
  const left = SAMPLES_PER_BOX - box.samples.length;
  return (
    <Screen inTabs>
      <ScreenTitle
        title={`2 דוגמיות לגיל ${age(ageInMonths(child.birthMonth, today))}`}
        detail={left === 0 ? "נבחרו 2, נכנסות לקופסה הבאה" : `אפשר לבחור עוד ${left}`}
      />
      <View className="gap-2">
        {SAMPLES.map((s) => (
          <OptionCard
            key={s.id}
            title={s.title}
            detail={s.detail}
            selected={box.samples.includes(s.id)}
            onPress={() => updateBox({ samples: toggleSample(box.samples, s.id) })}
          />
        ))}
      </View>
    </Screen>
  );
}
