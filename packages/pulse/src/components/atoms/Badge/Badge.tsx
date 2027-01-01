import React from "react";
import { contrast, mixColor, onColor, primitive } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import { Box, Text } from "../../foundations";
import { badgeColor, badgeMetrics } from "./Badge.styles";
import type { BadgeProps } from "./Badge.types";
export function Badge({
  label,
  children,
  badgeContent,
  tone = "neutral",
  variant = "stroke",
  color,
  customColor,
  size = "medium",
  max = 99,
  testID,
  dataTestId,
  accessibilityLabel,
  showZero = true,
  invisible = false,
  style,
}: BadgeProps) {
  const { palette: p } = useTheme();
  const shade = badgeColor(p, tone, color, customColor);
  const metrics = badgeMetrics[size] ?? badgeMetrics.medium;
  const content = badgeContent ?? label ?? children;
  if (invisible || (!showZero && content === 0)) return null;
  if (variant === "dot")
    return (
      <Box
        testID={testID ?? dataTestId}
        accessible
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel ?? label ?? tone + " status"}
        style={[
          {
            alignSelf: "flex-start",
            width: metrics.dot,
            height: metrics.dot,
            borderRadius: metrics.dot / 2,
            backgroundColor: shade,
          },
          style,
        ]}
      />
    );
  const limit = Number.isFinite(max) ? Math.max(0, Math.floor(max)) : 99;
  const display =
    typeof content !== "number"
      ? content
      : !Number.isFinite(content)
        ? "—"
        : content > limit
          ? limit + "+"
          : content;
  const tint = mixColor(p.surface, shade, 0.1);
  const foreground =
    variant === "standard"
      ? onColor(shade)
      : contrast(shade, tint) >= 4.5
        ? shade
        : p.text;
  return (
    <Box
      testID={testID ?? dataTestId}
      accessibilityLabel={accessibilityLabel}
      accessible={accessibilityLabel ? true : undefined}
      style={[
        {
          alignSelf: "flex-start",
          alignItems: "center",
          minWidth: metrics.y * 2 + 18,
          paddingHorizontal: metrics.x,
          paddingVertical: metrics.y,
          borderRadius: primitive.radius.pill,
          borderWidth: 1,
          borderColor:
            variant === "standard" ? shade : mixColor(p.surface, shade, 0.26),
          backgroundColor: variant === "standard" ? shade : tint,
        },
        style,
      ]}
    >
      {typeof display === "string" || typeof display === "number" ? (
        <Text
          variant={metrics.text}
          color={foreground}
          weight="600"
          align="center"
          tabular={typeof display === "number" ? true : undefined}
        >
          {display}
        </Text>
      ) : (
        display
      )}
    </Box>
  );
}
