import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { ForecastPanel } from "@/components/forecast-panel";
import { StockSheet } from "@/components/stock-sheet";
import { gramsToNextSize, nextSize } from "@/core/catalog";
import { addDays, type Day } from "@/core/dates";
import { runsOutBefore, stockOn } from "@/core/forecast";
import { boxUnits, nextDeliveryDay, reportStock, type Household } from "@/core/household";
import { dayName } from "@/lib/format";
import { useLightStatusBar } from "@/lib/use-light-status-bar";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { Character } from "@/ui/brand";
import { Icon } from "@/ui/icon";
import { Screen } from "@/ui/screen";
import { Text } from "@/ui/text";

const NEAR_NEXT_SIZE_GRAMS = 1000;

export default function Home() {
  useLightStatusBar();
  const h = useHousehold();
  const { today, update } = useHouseholdStore();
  const [reporting, setReporting] = useState(false);
  const count = stockOn(h.stock, h.perDay, today);
  const coming = !h.paused && !h.box.skipped;
  const late = coming && runsOutBefore(count, h.perDay, today, h.box.date);
  const grams = gramsToNextSize(h.child.weightKg);
  const next = nextSize(h.size);

  return (
    <Screen
      inTabs
      header={<ForecastPanel household={h} count={count} today={today} onReport={() => setReporting(true)} />}
    >
      {late ? <LateCard delivery={h.box.date} today={today} /> : <BoxCard household={h} coming={coming} />}
      {next !== null && grams !== null && grams <= NEAR_NEXT_SIZE_GRAMS && (
        <LinkCard
          href="/size"
          title={`מתקרבים למידה ${next}`}
          detail={grams > 0 ? `חסרים ${grams} גרם` : "הגיע הזמן לבדוק"}
        />
      )}
      <StockSheet
        open={reporting}
        onClose={() => setReporting(false)}
        onReport={(reported) => update((x) => reportStock(x, reported, today))}
      />
    </Screen>
  );
}

function LateCard({ delivery, today }: { delivery: Day; today: Day }) {
  const updateBox = useHouseholdStore((s) => s.updateBox);
  const rush = nextDeliveryDay(addDays(today, 1));
  return (
    <View accessibilityLiveRegion="polite" className="gap-3 rounded-3xl bg-highlight p-5">
      <View className="flex-row items-center gap-3">
        <Character mood="alert" size={44} />
        <Text variant="strong" tone="highlight" className="flex-1">{`זה ייגמר לפני יום ${dayName(delivery)}`}</Text>
      </View>
      {rush < delivery && (
        <Button size="lg" onPress={() => updateBox({ date: rush })}>{`להקדים את הקופסה ליום ${dayName(rush)}`}</Button>
      )}
    </View>
  );
}

function BoxCard({ household: { box, paused }, coming }: { household: Household; coming: boolean }) {
  const title = paused
    ? "המנוי מוקפא"
    : box.skipped
      ? "דילגתם על הקופסה הזו"
      : `הקופסה מגיעה ביום ${dayName(box.date)}`;
  const contents = [`${boxUnits(box)} טיטולים`, box.wipes && "מגבונים", box.samples.length > 0 && "דוגמיות"]
    .filter(Boolean)
    .join(", ");
  return (
    <LinkCard
      href={paused ? "/account" : "/box"}
      title={title}
      detail={coming ? contents : "אפשר להחזיר בכל רגע"}
      highlighted
    >
      {paused && <Character mood="asleep" size={40} />}
    </LinkCard>
  );
}

type LinkCardProps = {
  href: "/box" | "/size" | "/account";
  title: string;
  detail: string;
  highlighted?: boolean;
  children?: ReactNode;
};

function LinkCard({ href, title, detail, highlighted = false, children }: LinkCardProps) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => router.navigate(href)}
      className={`flex-row items-center gap-3 rounded-3xl p-5 active:opacity-80 ${highlighted ? "bg-highlight" : "bg-surface"}`}
    >
      {children}
      <View className="flex-1">
        <Text variant="strong">{title}</Text>
        <Text variant="label" tone={highlighted ? "highlight" : "muted"}>
          {detail}
        </Text>
      </View>
      <Icon name="forward" size={22} />
    </Pressable>
  );
}
