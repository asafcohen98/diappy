import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/ui/text";

type Props = { open: boolean; title: string; onClose: () => void; children: ReactNode };

/** Plain React Native, so it also runs in Expo Go. HeroUI's BottomSheet needs a native module. */
export function Sheet({ open, title, onClose, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ direction: "rtl" }}>
        <Pressable accessibilityLabel="סגירה" onPress={onClose} className="absolute inset-0 bg-inverse/50" />
        <View
          accessibilityViewIsModal
          className="gap-4 rounded-t-3xl bg-overlay px-6 pt-6"
          style={{ paddingBottom: insets.bottom + 24 }}
        >
          <View className="flex-row items-center justify-between">
            <Text variant="heading">{title}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={onClose}
              className="min-h-11 justify-center active:opacity-60"
            >
              <Text variant="label" tone="muted">
                סגירה
              </Text>
            </Pressable>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}
