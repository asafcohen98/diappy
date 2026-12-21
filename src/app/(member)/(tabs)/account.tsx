import { router } from "expo-router";
import { Button } from "heroui-native/button";
import { Alert } from "react-native";
import { DEFAULT_PACKS, PACK_SIZE } from "@/core/catalog";
import { useHousehold, useHouseholdStore } from "@/store/household-store";
import { Character } from "@/ui/brand";
import { Row, SwitchRow } from "@/ui/controls";
import { Screen, ScreenTitle, Section } from "@/ui/screen";

export default function Account() {
  const { child, size, cadenceWeeks, whatsapp, paused } = useHousehold();
  const { update, cancel } = useHouseholdStore();

  const confirmCancel = () =>
    Alert.alert("לבטל את המנוי?", `לא יישלחו עוד קופסאות, והמידע על ${child.nickname} יימחק מהמכשיר.`, [
      { text: "להשאיר את המנוי", style: "cancel" },
      { text: "לבטל ולמחוק", style: "destructive", onPress: cancel },
    ]);

  return (
    <Screen
      inTabs
      footer={
        <Button variant="ghost" onPress={confirmCancel}>
          ביטול המנוי
        </Button>
      }
    >
      <ScreenTitle title="המשפחה והמנוי" />
      <Section title="המשפחה">
        <Row title={child.nickname} detail={`${child.weightKg.toFixed(1)} ק״ג, מידה ${size}`}>
          <Button variant="outline" size="md" onPress={() => router.push("/size")}>
            לעדכן
          </Button>
        </Row>
        <Row title="הורה נוסף ומטפלת" detail="ייפתח עם חשבונות אמיתיים" />
      </Section>
      <Section title="המנוי">
        <Row
          title={`${DEFAULT_PACKS[cadenceWeeks] * PACK_SIZE} טיטולים`}
          detail={cadenceWeeks === 2 ? "כל שבועיים" : "כל 4 שבועות"}
        >
          <Button variant="outline" size="md" onPress={() => router.push("/plan")}>
            לשנות
          </Button>
        </Row>
        <SwitchRow
          title="עדכונים בוואטסאפ"
          detail="לפני שהקופסה ננעלת וכשהיא יוצאת"
          value={whatsapp}
          onChange={(on) => update((h) => ({ ...h, whatsapp: on }))}
        />
        <SwitchRow
          title="הקפאת המנוי"
          detail={paused ? "מוקפא, לא יישלחו קופסאות" : "לחופשה, או כשיש עודף"}
          value={paused}
          onChange={(on) => update((h) => ({ ...h, paused: on }))}
        >
          {paused && <Character mood="asleep" size={40} />}
        </SwitchRow>
      </Section>
    </Screen>
  );
}
