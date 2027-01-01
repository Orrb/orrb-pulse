import React from "react";
import { clamp, primitive } from "@orrb/pulse-designkit";
import { useControlledState } from "../../../theme";
import { HStack, Text } from "../../foundations";
import { Icon } from "../../icons";
import { IconButton } from "../IconButton";
export type CounterProps = {
  value?: number;
  /** Initial quantity for uncontrolled use. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Names the quantity for assistive technology. */
  label?: string;
  disabled?: boolean;
  /** Formats the visible and announced value. */
  formatValue?: (value: number) => string;
  testID?: string;
};
export function Counter({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  label = "Quantity",
  disabled = false,
  formatValue = String,
  testID,
}: CounterProps) {
  const lo = Number.isFinite(min) ? min : 0;
  const hi = Number.isFinite(max) ? Math.max(lo, max) : lo;
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  const [raw, set] = useControlledState(value, defaultValue ?? lo, onChange);
  const current = clamp(Number.isFinite(raw) ? raw : lo, lo, hi);
  // Rounds away binary noise from fractional steps such as 0.1.
  const move = (by: number) =>
    set(clamp(Number((current + by).toFixed(10)), lo, hi));
  const round = { borderRadius: primitive.radius.pill };
  return (
    <HStack gap={4} testID={testID}>
      <IconButton
        label={"Decrease " + label}
        icon={<Icon name="minus" size={18} />}
        variant="outline"
        style={round}
        disabled={disabled || current <= lo}
        onPress={() => move(-increment)}
      />
      <Text
        accessibilityLabel={label + ": " + formatValue(current)}
        accessibilityLiveRegion="polite"
        weight="600"
        align="center"
        tabular
        style={{ minWidth: 40 }}
      >
        {formatValue(current)}
      </Text>
      <IconButton
        label={"Increase " + label}
        icon={<Icon name="plus" size={18} />}
        variant="outline"
        style={round}
        disabled={disabled || current >= hi}
        onPress={() => move(increment)}
      />
    </HStack>
  );
}
