import { primitive } from "@orrb/pulse-designkit";
import type { ButtonProps } from "./Button.types";
type Size = "xs" | "sm" | "md" | "lg" | "xl";
const aliases: Record<string, Size> = {
  small: "sm",
  medium: "md",
  large: "lg",
};
export const actionMetrics: Record<
  Size,
  { height: number; padding: number; text: "small" | "body" }
> = {
  xs: { height: 32, padding: 10, text: "small" },
  sm: { height: 40, padding: 14, text: "small" },
  md: { height: primitive.touch.min, padding: 16, text: "body" },
  lg: { height: primitive.touch.large, padding: 20, text: "body" },
  xl: { height: 64, padding: 24, text: "body" },
};
export function resolveSize(size: NonNullable<ButtonProps["size"]>): Size {
  const resolved = aliases[size] ?? (size as Size);
  return resolved in actionMetrics ? resolved : "md";
}
