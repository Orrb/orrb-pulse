import React from "react";
import { Animated, View, type StyleProp, type ViewStyle } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { MotionPressable, useMotionNumber } from "../../../motion";
import { useControlledState, useHaptics, useTheme } from "../../../theme";
import { Caption, HStack, Stack, Text } from "../../foundations";
import type { ChoiceProps } from "../Checkbox";
export type RadioButtonProps = ChoiceProps & {
  size?: "small" | "medium" | "large";
  labelPlacement?: "start" | "end";
  accessibilityLabel?: string;
  testID?: string;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
};
export function RadioButton({
  label,
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  description,
  size = "medium",
  labelPlacement = "end",
  accessibilityLabel,
  testID,
  haptic = false,
  style,
}: RadioButtonProps) {
  const { palette: p, semantic } = useTheme();
  const [selected, set] = useControlledState(checked, defaultChecked, onChange);
  const fill = useMotionNumber(selected ? 1 : 0, primitive.motion.fast);
  const tap = useHaptics(haptic);
  const d = size === "small" ? 20 : size === "large" ? 28 : 24;
  const dot = d / 2;
  return (
    <MotionPressable
      testID={testID}
      accessibilityRole="radio"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={description}
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={() => {
        tap();
        set(true);
      }}
      style={[
        {
          minHeight: primitive.touch.min,
          justifyContent: "center",
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <HStack
        gap={12}
        direction={labelPlacement === "start" ? "row-reverse" : "row"}
      >
        <View
          style={{
            width: d,
            height: d,
            borderRadius: d / 2,
            borderWidth: 1.5,
            borderColor: selected ? p.primary : semantic.controlBorder,
            backgroundColor: p.surface,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Animated.View
            style={{
              width: dot,
              height: dot,
              borderRadius: dot / 2,
              backgroundColor: p.primary,
              opacity: fill,
              transform: [
                {
                  scale: fill.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.4, 1],
                  }),
                },
              ],
            }}
          />
        </View>
        <Stack style={{ flex: 1 }} gap={2}>
          <Text>{label}</Text>
          {description && <Caption>{description}</Caption>}
        </Stack>
      </HStack>
    </MotionPressable>
  );
}
