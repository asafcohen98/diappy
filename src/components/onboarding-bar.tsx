import { View } from "react-native";
import { BackButton } from "@/ui/controls";

export function OnboardingBar({ step, onBack }: { step: 1 | 2; onBack: () => void }) {
  return (
    <View className="flex-row items-center gap-3">
      <BackButton onPress={onBack} />
      <View accessible accessibilityLabel={`שלב ${step} מתוך 2`} className="flex-1 flex-row gap-1.5">
        <View className="h-1 flex-1 rounded-full bg-foreground" />
        <View className={`h-1 flex-1 rounded-full ${step === 2 ? "bg-foreground" : "bg-default"}`} />
      </View>
    </View>
  );
}
