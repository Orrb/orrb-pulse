import {
  toneColor,
  type Palette,
  type Tone,
  type primitive,
} from "@orrb/pulse-designkit";
import type { BadgeColor, BadgeProps } from "./Badge.types";
export const badgeMetrics: Record<
  NonNullable<BadgeProps["size"]>,
  {
    dot: number;
    x: number;
    y: number;
    text: keyof typeof primitive.typography;
  }
> = {
  xsmall: { dot: 8, x: 6, y: 1, text: "caption" },
  small: { dot: 10, x: 8, y: 2, text: "caption" },
  medium: { dot: 12, x: 10, y: 4, text: "caption" },
  large: { dot: 14, x: 12, y: 5, text: "small" },
  xlarge: { dot: 16, x: 14, y: 7, text: "small" },
};
export function badgeColor(
  p: Palette,
  tone: Tone,
  color?: BadgeColor,
  customColor?: string,
) {
  if (customColor && /^#[0-9a-f]{6}$/i.test(customColor)) return customColor;
  switch (color) {
    case "green":
      return p.success;
    case "red":
      return p.error;
    case "yellow":
    case "orange":
      return p.warning;
    case "blue":
    case "purple":
    case "complementary":
      return p.info;
    case "brand":
    case "black":
      return p.primary;
    case "gray":
    case "lightGray":
      return p.secondary;
    default:
      return toneColor(p, tone);
  }
}
