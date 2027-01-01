import type React from "react";
import type { TextInputProps as NativeInputProps } from "react-native";
export type TextInputProps = NativeInputProps & {
  label?: string;
  /** Validation message; replaces helper and marks the field invalid. */
  error?: string;
  /** Supporting text below the field. */
  helper?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  size?: "small" | "medium";
  /** Marks the label and announces the field as required. */
  required?: boolean;
  /** Dims the field and blocks editing. */
  disabled?: boolean;
  /** Blocks editing but keeps the value readable and selectable. */
  readOnly?: boolean;
  /** Shows the character count; uses maxLength when supplied. */
  showCount?: boolean;
};
