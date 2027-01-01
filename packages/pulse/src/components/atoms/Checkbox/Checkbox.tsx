import React from "react";
import { Animated } from "react-native";
import { MotionPressable as Pressable, useStateSquash } from "../../../motion";
import { useTheme, useControlledState, useHaptics } from "../../../theme";
import { HStack, Stack, Text, Caption } from "../../foundations";
import { Icon } from "../../icons";
import type { CheckboxProps } from "./Checkbox.types";
import { checkboxStyles } from "./Checkbox.styles";
export function Checkbox({
  label,
  checked,
  defaultChecked = false,
  disabled,
  onChange,
  description,
  indeterminate = false,
  size = "medium",
  labelPlacement = "end",
  accessibilityLabel,
  testID,
  haptic = false,
  style,
}: CheckboxProps) {
  const { palette, semantic } = useTheme();
  const [selected, set] = useControlledState(checked, defaultChecked, onChange);
  const active = selected || indeterminate;
  const squash = useStateSquash(active);
  const tap = useHaptics(haptic);
  const d = size === "small" ? 20 : size === "large" ? 28 : 24;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={description}
      accessibilityState={{
        checked: indeterminate ? "mixed" : selected,
        disabled,
      }}
      disabled={disabled}
      onPress={() => {
        if (!disabled) {
          tap();
          set(indeterminate || !selected);
        }
      }}
      style={[
        checkboxStyles.control,
        disabled && checkboxStyles.disabled,
        style,
      ]}
    >
      <HStack
        direction={labelPlacement === "start" ? "row-reverse" : "row"}
        gap={12}
      >
        <Animated.View
          style={[
            checkboxStyles.indicator,
            {
              width: d,
              height: d,
              borderColor: active ? palette.primary : semantic.controlBorder,
              backgroundColor: active ? palette.primary : palette.surface,
              transform: [{ scaleY: squash }],
            },
          ]}
        >
          {active && (
            <Icon
              name={indeterminate ? "minus" : "check"}
              size={d - 6}
              color={palette.onPrimary}
            />
          )}
        </Animated.View>
        <Stack style={{ flex: 1 }} gap={2}>
          <Text>{label}</Text>
          {description && <Caption>{description}</Caption>}
        </Stack>
      </HStack>
    </Pressable>
  );
}
