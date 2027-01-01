import type { StyleProp, ViewStyle } from "react-native";
export type ChoiceProps = {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
  description?: string;
};
export type CheckboxProps = ChoiceProps & {
  indeterminate?: boolean;
  size?: "small" | "medium" | "large";
  labelPlacement?: "start" | "end";
  accessibilityLabel?: string;
  testID?: string;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
};
