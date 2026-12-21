import { Switch } from "heroui-native/switch";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/ui/icon";
import { Text } from "@/ui/text";
import { tv } from "@/ui/tv";

const option = tv({
  base: "rounded-2xl border border-control bg-background active:opacity-70",
  variants: { selected: { true: "border-foreground bg-highlight" } },
});

function SquareButton({
  label,
  icon,
  disabled,
  onPress,
}: {
  label: string;
  icon: "plus" | "minus";
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      className="size-11 items-center justify-center rounded-xl border border-control active:opacity-70 disabled:opacity-40"
    >
      <Icon name={icon} size={20} />
    </Pressable>
  );
}

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  /** Spoken names of the two buttons. */
  less: string;
  more: string;
  children: ReactNode;
};

export function Stepper({ value, onChange, min, max, step = 1, less, more, children }: StepperProps) {
  const set = (n: number) => onChange(Math.min(max, Math.max(min, Math.round(n * 10) / 10)));
  return (
    <View className="flex-row items-center justify-between gap-2">
      <SquareButton label={less} icon="minus" disabled={value <= min} onPress={() => set(value - step)} />
      <View accessibilityLiveRegion="polite" className="min-w-7 items-center">
        {children}
      </View>
      <SquareButton label={more} icon="plus" disabled={value >= max} onPress={() => set(value + step)} />
    </View>
  );
}

type ChoicesProps<T> = {
  label: string;
  value: T | null;
  options: { value: T; title: string; caption?: string }[];
  onChange: (value: T) => void;
};

export function Choices<T extends string | number>({ label, value, options, onChange }: ChoicesProps<T>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} className="flex-row gap-2">
      {options.map((o) => (
        <Pressable
          key={o.value}
          accessibilityRole="radio"
          accessibilityState={{ checked: o.value === value }}
          onPress={() => onChange(o.value)}
          className={option({
            selected: o.value === value,
            className: "min-h-13 flex-1 items-center justify-center p-1.5",
          })}
        >
          {o.caption && <Text variant="label">{o.caption}</Text>}
          <Text variant="strong">{o.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

type OptionCardProps = { title: string; detail: string; onPress: () => void; className?: string; selected?: boolean };

/** Leave `selected` out for a plain button. Pass it for something that can be picked and unpicked. */
export function OptionCard({ title, detail, onPress, className, selected }: OptionCardProps) {
  return (
    <Pressable
      accessibilityRole={selected === undefined ? "button" : "checkbox"}
      accessibilityState={selected === undefined ? undefined : { checked: selected }}
      onPress={onPress}
      className={option({ selected, className: ["min-h-20 flex-row items-center gap-3 px-4 py-3", className] })}
    >
      <View className="flex-1">
        <Text variant="strong">{title}</Text>
        <Text variant="label" tone={selected ? "highlight" : "muted"}>
          {detail}
        </Text>
      </View>
      {selected && <Icon name="check" size={20} weight={2.5} />}
    </Pressable>
  );
}

export function Row({ title, detail, children }: { title: string; detail: string; children?: ReactNode }) {
  return (
    <View className="min-h-17 flex-row items-center gap-3 border-b border-separator py-2.5">
      <View className="flex-1">
        <Text variant="strong">{title}</Text>
        <Text variant="label" tone="muted">
          {detail}
        </Text>
      </View>
      {children}
    </View>
  );
}

type SwitchRowProps = {
  title: string;
  detail: string;
  value: boolean;
  onChange: (value: boolean) => void;
  children?: ReactNode;
};

export function SwitchRow({ title, detail, value, onChange, children }: SwitchRowProps) {
  return (
    <Row title={title} detail={detail}>
      {children}
      <Switch accessibilityLabel={title} isSelected={value} onSelectedChange={onChange} />
    </Row>
  );
}

export function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="חזרה"
      onPress={onPress}
      className="-ms-3 size-11 items-center justify-center active:opacity-60"
    >
      <Icon name="back" size={26} />
    </Pressable>
  );
}
