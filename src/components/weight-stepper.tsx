import { Stepper } from "@/ui/controls";
import { Text } from "@/ui/text";

export const MIN_KG = 2;
export const MAX_KG = 18;

export function WeightStepper({ value, onChange }: { value: number; onChange: (kg: number) => void }) {
  return (
    <Stepper
      value={value}
      min={MIN_KG}
      max={MAX_KG}
      step={0.1}
      less="להוריד 100 גרם"
      more="להוסיף 100 גרם"
      onChange={onChange}
    >
      <Text variant="display">
        {value.toFixed(1)}
        <Text variant="body"> ק״ג</Text>
      </Text>
    </Stepper>
  );
}
