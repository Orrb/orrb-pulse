import type React from "react";
import type { PressableProps, StyleProp, ViewStyle } from "react-native";
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link"
  | "glass"
  | "gradient"
  | "contained"
  | "outlined"
  | "text";
export type ButtonProps = Omit<
  PressableProps,
  "children" | "style" | "onPress"
> & {
  label?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "small" | "medium" | "large";
  loading?: boolean;
  /** Optional visible and localized loading label. */
  loadingLabel?: string;
  /** Optional determinate progress from zero to one while loading. */
  progress?: number;
  onPress?: () => void;
  icon?: React.ReactNode;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  /** Content placement; start suits menu rows, between suits select triggers. */
  contentAlign?: "start" | "center" | "between";
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
};
