import React from "react";
import { Animated, View } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { useMotionNumber, useStateSquash } from "../motion";
import { useTheme } from "../theme";
import { Icon, type IconName } from "./icons";
/** @internal Outline glyph that fills from the bottom when selected. */
export function LiquidGlyph({
  name,
  filled,
  size,
  color,
}: {
  name: IconName;
  filled: boolean;
  size: number;
  color: string;
}) {
  const { palette } = useTheme();
  const level = useMotionNumber(filled ? 1 : 0, primitive.motion.normal, false);
  const settle = useStateSquash(filled);
  return (
    <Animated.View
      pointerEvents="none"
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, transform: [{ scale: settle }] }}
    >
      <Icon name={name} size={size} color={palette.secondary} />
      <Animated.View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          height: level.interpolate({
            inputRange: [0, 1],
            outputRange: [0, size],
          }),
        }}
      >
        <View style={{ position: "absolute", bottom: 0, left: 0 }}>
          <Icon name={name} size={size} color={color} filled />
        </View>
      </Animated.View>
    </Animated.View>
  );
}
