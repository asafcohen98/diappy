import { View } from "react-native";
import { PACK_SIZE } from "@/core/catalog";
import { OptionCard } from "@/ui/controls";
import { Sheet } from "@/ui/sheet";

const LEVELS = [
  { title: "ממש מעט", detail: "עד 10 טיטולים", count: 8 },
  { title: "חצי חבילה", detail: `בערך ${PACK_SIZE / 2}`, count: PACK_SIZE / 2 },
  { title: "חבילה", detail: `בערך ${PACK_SIZE}`, count: PACK_SIZE },
  { title: "יותר מחבילה", detail: `בערך ${PACK_SIZE * 1.5}`, count: PACK_SIZE * 1.5 },
];

type Props = { open: boolean; onClose: () => void; onReport: (count: number) => void };

/** A rough answer in one tap. Nobody counts diapers. */
export function StockSheet({ open, onClose, onReport }: Props) {
  return (
    <Sheet open={open} title="כמה נשאר בערך?" onClose={onClose}>
      <View className="flex-row flex-wrap">
        {LEVELS.map((level) => (
          <View key={level.title} className="w-1/2 p-1">
            <OptionCard
              title={level.title}
              detail={level.detail}
              onPress={() => {
                onReport(level.count);
                onClose();
              }}
            />
          </View>
        ))}
      </View>
    </Sheet>
  );
}
