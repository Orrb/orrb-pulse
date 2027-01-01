import React from "react";
import Svg, { Path, Circle, G } from "react-native-svg";
import { I18nManager, Platform } from "react-native";
import { toneColor, type Tone } from "@orrb/pulse-designkit";
import { useIconPalette } from "./IconTheme";
import type { IconName } from "./icon-names";
export { iconNames, type IconName } from "./icon-names";
const paths: Partial<Record<IconName, string>> = {
  "arrow-left": "M19 12H5m7-7-7 7 7 7",
  "arrow-right": "M5 12h14m-7-7 7 7-7 7",
  x: "m6 6 12 12M18 6 6 18",
  check: "m5 12 4 4L19 6",
  "chevron-down": "m6 9 6 6 6-6",
  "chevron-right": "m9 6 6 6-6 6",
  home: "m3 10 9-7 9 7v10H3z M9 20v-7h6v7",
  car: "M4 17v-5l2.5-6h11L20 12v5zM4 12h16M6 17v2.5M18 17v2.5M7.5 14.5h.01M16.5 14.5h.01",
  message: "M4 4h16v12H9l-5 4z",
  user: "M5 21v-3a7 7 0 0 1 14 0v3",
  "map-pin": "M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0z",
  calendar: "M5 5h14v16H5zM5 9h14M8 3v4m8-4v4",
  clock: "M12 6v6l4 2",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  shield: "M12 3 20 6v6c0 5-8 9-8 9S4 17 4 12V6z",
  bell: "M6 17h12l-2-4V9a4 4 0 0 0-8 0v4zM10 20h4",
  settings:
    "M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1",
  location: "M4 11 20 4l-7 16-2-7z",
  wallet: "M4 6h16v14H4zM4 6l13-3v3m-1 7h4",
  star: "m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  share: "M12 14V3m-5 5 5-5 5 5M5 12v9h14v-9",
  copy: "M8 8h12v13H8zM16 8V3H4v13h4",
  menu: "M4 6h16M4 12h16M4 18h16",
  route: "M6 6h7a4 4 0 0 1 0 8H9a2 2 0 0 0 0 4h7",
  heart:
    "M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z",
  "chevron-left": "m15 6-6 6 6 6",
  "arrow-up": "M12 19V5m-7 7 7-7 7 7",
  "arrow-down": "M12 5v14m7-7-7 7-7-7",
  alert: "M12 4 2.8 20h18.4zM12 10v4m0 3v.01",
  info: "M12 11v5m0-8v.01",
  "wifi-off":
    "M4 4l16 16M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4-2.4m5.5.2a10 10 0 0 1 4.5 2.2M12 19.5v.01",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z",
  "eye-off":
    "M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.9M6.2 6.9C3.5 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4.4-1",
  phone:
    "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
};
export type IconProps = {
  name: IconName;
  /** Glyph dimension, not an interactive touch target. */
  size?: number;
  color?: string;
  tone?: Tone;
  muted?: boolean;
  /** Meaningful accessible name; omit for decorative icons inside labelled controls. */
  label?: string;
  /** Stroke in the 24-unit viewBox. Default: 1.75. */
  strokeWidth?: number;
  /** Fills closed glyphs such as star and heart. */
  filled?: boolean;
  /** Auto mirrors directional glyphs according to the native RTL setting. */
  mirror?: "never" | "auto" | "always";
};
const directionalIcons: readonly IconName[] = [
  "arrow-left",
  "arrow-right",
  "chevron-right",
  "chevron-left",
];
export function Icon({
  name,
  size = 22,
  color,
  tone,
  muted,
  label,
  strokeWidth = 1.75,
  filled = false,
  mirror = "never",
}: IconProps) {
  const palette = useIconPalette();
  const stroke =
    color ??
    (tone
      ? toneColor(palette, tone)
      : muted
        ? palette.secondary
        : palette.text);
  const dimension = Number.isFinite(size) && size > 0 ? size : 22;
  const width =
    Number.isFinite(strokeWidth) && strokeWidth > 0
      ? Math.min(4, Math.max(0.5, strokeWidth))
      : 1.75;
  const mirrored =
    mirror === "always" ||
    (mirror === "auto" && I18nManager.isRTL && directionalIcons.includes(name));
  const hasLabel = Boolean(label?.trim());
  const webAccessibility =
    Platform.OS === "web"
      ? {
          "aria-hidden": !hasLabel,
          "aria-label": hasLabel ? label : undefined,
          role: hasLabel ? ("img" as const) : undefined,
        }
      : {};
  return (
    <Svg
      {...webAccessibility}
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      accessible={hasLabel}
      accessibilityLabel={hasLabel ? label : undefined}
      accessibilityRole={hasLabel ? "image" : undefined}
      accessibilityElementsHidden={!hasLabel}
      importantForAccessibility={hasLabel ? "yes" : "no-hide-descendants"}
      pointerEvents="none"
      fill={filled ? stroke : "none"}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <G transform={mirrored ? "translate(24 0) scale(-1 1)" : undefined}>
        {paths[name] && <Path d={paths[name]} />}
        {name === "search" && (
          <>
            <Circle cx={10.5} cy={10.5} r={6.5} />
            <Path d="m16 16 5 5" />
          </>
        )}
        {name === "user" && <Circle cx={12} cy={7} r={3.5} />}
        {name === "map-pin" && <Circle cx={12} cy={10} r={2.5} />}
        {(name === "clock" || name === "info") && (
          <Circle cx={12} cy={12} r={9} />
        )}
        {name === "eye" && <Circle cx={12} cy={12} r={3} />}
        {name === "settings" && <Circle cx={12} cy={12} r={4} />}
        {name === "route" && (
          <>
            <Circle cx={4} cy={6} r={2} />
            <Circle cx={18} cy={18} r={2} />
          </>
        )}
      </G>
    </Svg>
  );
}
