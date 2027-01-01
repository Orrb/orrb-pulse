import React from "react";
import Svg, {
  Path,
  Circle,
  Ellipse,
  Rect,
  Line,
  Polygon,
  Polyline,
} from "react-native-svg";
import { Platform } from "react-native";
import { useIconPalette } from "./IconTheme";
import type { IconNode } from "./reference-icon-glyphs";
export type GlyphIconProps = {
  /** Glyph dimension in logical points, not an interactive touch target. */
  size?: number;
  /** Explicit stroke color; defaults to the theme text color. */
  color?: string;
  /** Stroke in the 24-unit viewBox, from 0.5 to 4. */
  strokeWidth?: number;
  /** Accessible name; omit for decorative icons inside labelled controls. */
  label?: string;
};
const elements = {
  path: Path,
  circle: Circle,
  ellipse: Ellipse,
  rect: Rect,
  line: Line,
  polygon: Polygon,
  polyline: Polyline,
} as const;
/** @internal */
export function GlyphSvg({
  nodes,
  size = 24,
  color,
  strokeWidth = 1.75,
  label,
}: GlyphIconProps & { nodes: readonly IconNode[] }) {
  const palette = useIconPalette();
  const stroke = color ?? palette.text;
  const dimension = Number.isFinite(size)
    ? Math.min(512, Math.max(1, size))
    : 24;
  const width = Number.isFinite(strokeWidth)
    ? Math.max(0.5, Math.min(4, strokeWidth))
    : 1.75;
  const hasLabel = Boolean(label?.trim());
  return (
    <Svg
      {...(Platform.OS === "web"
        ? {
            "aria-hidden": !hasLabel,
            "aria-label": hasLabel ? label : undefined,
            role: hasLabel ? ("img" as const) : undefined,
          }
        : {})}
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      color={stroke}
      accessible={hasLabel}
      accessibilityLabel={hasLabel ? label : undefined}
      accessibilityRole={hasLabel ? "image" : undefined}
      accessibilityElementsHidden={!hasLabel}
      importantForAccessibility={hasLabel ? "yes" : "no-hide-descendants"}
      pointerEvents="none"
    >
      {nodes.map(([tag, attributes], index) => {
        const {
          key: _key,
          stroke: sourceStroke,
          strokeWidth: _sourceWidth,
          fill,
          ...rest
        } = attributes;
        const Component = elements[tag as keyof typeof elements];
        if (!Component) return null;
        const stroked = sourceStroke && sourceStroke !== "none";
        return (
          <Component
            key={index}
            {...rest}
            stroke={stroked ? stroke : sourceStroke ? "none" : undefined}
            strokeWidth={stroked ? width : undefined}
            fill={
              fill === "currentColor"
                ? stroke
                : typeof fill === "string"
                  ? fill
                  : undefined
            }
          />
        );
      })}
    </Svg>
  );
}
/** @internal */
export function createGlyphIcon(name: string, nodes: readonly IconNode[]) {
  function NamedIcon(props: GlyphIconProps) {
    return <GlyphSvg nodes={nodes} {...props} />;
  }
  return Object.assign(NamedIcon, { displayName: name });
}
