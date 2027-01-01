import type { ViewStyle } from "react-native";
import { clamp } from "@orrb/pulse-designkit";
import type { AvatarProps } from "./Avatar.types";
const presets = { xsmall: 28, small: 36, medium: 44, large: 56, xlarge: 72 };
export function avatarDimension(size: AvatarProps["size"]) {
  const requested = typeof size === "string" ? presets[size] : size;
  return typeof requested === "number" && Number.isFinite(requested)
    ? Math.max(24, requested)
    : presets.medium;
}
export function avatarRadius(d: number, shape: AvatarProps["shape"]) {
  return shape === "rounded"
    ? Math.round(d * 0.24)
    : shape === "square"
      ? Math.round(d * 0.08)
      : d / 2;
}
/** Centers a corner marker on the avatar edge, following the circle's curve. */
export function markerLayout(d: number, shape: AvatarProps["shape"]) {
  const size = clamp(Math.round(d * 0.3), 10, 24);
  const edge =
    shape === "rounded" || shape === "square"
      ? -size * 0.25
      : (d / 2) * (1 - Math.SQRT1_2) - size / 2;
  return { size, inset: Math.round(edge) };
}
const honorifics = /^(mr|mrs|ms|miss|dr|prof|sir|shri|sri|smt|kumari)\.?$/i;
export function initialsOf(name: string, supplied?: string) {
  const custom = supplied?.trim();
  if (custom) return Array.from(custom).slice(0, 4).join("");
  const words = name
    .split(/[\s_]+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+/u, ""))
    .filter(Boolean);
  const named = words.filter((word) => !honorifics.test(word));
  const parts = named.length ? named : words;
  const first = parts[0];
  if (!first) return "";
  const last = parts.length > 1 ? parts[parts.length - 1] : undefined;
  return [first, last]
    .map((word) => (word ? (Array.from(word)[0] ?? "") : ""))
    .join("")
    .toUpperCase();
}
/** Image frame that fills the avatar without distortion and keeps one edge. */
export function coverFrame(
  d: number,
  ratio: number | undefined,
  position: AvatarProps["imagePosition"],
): ViewStyle {
  if (!ratio || ratio >= 1 || !position || position === "center")
    return { position: "absolute", top: 0, left: 0, width: d, height: d };
  return {
    position: "absolute",
    left: 0,
    width: d,
    height: d / ratio,
    ...(position === "top" ? { top: 0 } : { bottom: 0 }),
  };
}
