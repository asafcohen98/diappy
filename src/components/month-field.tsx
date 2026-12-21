import { useState } from "react";
import { Pressable, View } from "react-native";
import type { Day } from "@/core/dates";
import { MONTHS, monthName } from "@/lib/format";
import { Stepper } from "@/ui/controls";
import { Sheet } from "@/ui/sheet";
import { Text } from "@/ui/text";

const YEARS_BACK = 4;

type Props = { label: string; value: string; today: Day; onChange: (month: string) => void };

/** Month and year only. We never ask for the full birth date. */
export function MonthField({ label, value, today, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const thisYear = Number(today.slice(0, 4));
  const [year, setYear] = useState(value ? Number(value.slice(0, 4)) : thisYear);
  return (
    <View className="gap-1.5">
      <Text variant="label" tone="muted">
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${value ? monthName(value) : "לא נבחר"}`}
        onPress={() => setOpen(true)}
        className="h-14 justify-center rounded-2xl border border-field-border bg-field px-4 active:opacity-70"
      >
        <Text tone={value ? "default" : "muted"}>{value ? monthName(value) : "לבחירה"}</Text>
      </Pressable>
      <Sheet open={open} title={label} onClose={() => setOpen(false)}>
        <Stepper
          value={year}
          min={thisYear - YEARS_BACK}
          max={thisYear}
          less="שנה קודמת"
          more="שנה הבאה"
          onChange={setYear}
        >
          <Text variant="heading">{year}</Text>
        </Stepper>
        <View className="flex-row flex-wrap">
          {MONTHS.map((name, i) => {
            const month = `${year}-${String(i + 1).padStart(2, "0")}`;
            const selected = month === value;
            return (
              <View key={name} className="w-1/3 p-1">
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  disabled={month > today.slice(0, 7)}
                  onPress={() => {
                    onChange(month);
                    setOpen(false);
                  }}
                  className={`h-12 items-center justify-center rounded-xl active:opacity-70 disabled:opacity-40 ${selected ? "bg-highlight" : "bg-surface"}`}
                >
                  <Text variant="label">{name}</Text>
                </Pressable>
              </View>
            );
          })}
        </View>
      </Sheet>
    </View>
  );
}
