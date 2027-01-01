import type React from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { Tone } from "@orrb/pulse-designkit";
export type BadgeColor =
  | "green"
  | "yellow"
  | "red"
  | "blue"
  | "gray"
  | "lightGray"
  | "orange"
  | "brand"
  | "purple"
  | "complementary"
  | "black";
export type BadgeProps = {
  /** Visible text. */
  label?: string;
  children?: React.ReactNode;
  /** Number or custom content; takes precedence over label. */
  badgeContent?: React.ReactNode;
  tone?: Tone;
  /** Dot marker, solid fill, or tinted fill with a border. */
  variant?: "dot" | "standard" | "stroke";
  /** Named color; tone is preferred for meaning. */
  color?: BadgeColor;
  /** Six-digit hex color; overrides tone and color. */
  customColor?: string;
  size?: "xsmall" | "small" | "medium" | "large" | "xlarge";
  /** Largest number shown before a plus sign. */
  max?: number;
  testID?: string;
  /** @deprecated Use testID. */
  dataTestId?: string;
  accessibilityLabel?: string;
  /** Show the badge when the count is zero. */
  showZero?: boolean;
  /** Hide the badge without unmounting its parent. */
  invisible?: boolean;
  style?: StyleProp<ViewStyle>;
};
