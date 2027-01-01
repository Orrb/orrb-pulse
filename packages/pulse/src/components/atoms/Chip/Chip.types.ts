import type React from "react";
import type { StyleProp, ViewStyle } from "react-native";
export type ChipProps = {
  label: string;
  selected?: boolean;
  /** Omit for a static, non-interactive chip. */
  onPress?: () => void;
  /** Adds a remove action inside the chip. */
  onRemove?: () => void;
  /** Leading icon; inherits the chip's text color. */
  icon?: React.ReactNode;
  /** Small is 36 points tall and keeps a 48-point touch area. */
  size?: "small" | "medium";
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};
