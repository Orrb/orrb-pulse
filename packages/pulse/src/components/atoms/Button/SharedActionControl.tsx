import React from "react";
import { ActivityIndicator, Animated, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { primitive, onColor } from "@orrb/pulse-designkit";
import { MotionPressable as Pressable, useMotionNumber } from "../../../motion";
import { useTheme, useHaptics, useReducedMotion } from "../../../theme";
import { Text, HStack, Surface } from "../../foundations";
import { Icon, type IconProps } from "../../icons";
import type { ButtonProps } from "./Button.types";
import { actionMetrics, resolveSize } from "./Button.styles";
/** @internal */
export function SharedActionControl({
  iconOnly = false,
  label,
  children,
  variant: suppliedVariant = "primary",
  size: suppliedSize = "md",
  loading = false,
  loadingLabel,
  progress,
  disabled,
  onPress,
  icon,
  startIcon,
  endIcon,
  onClick,
  fullWidth = false,
  contentAlign = "center",
  haptic = false,
  style,
  ...props
}: ButtonProps & { iconOnly?: boolean }) {
  const variant =
    suppliedVariant === "contained"
      ? "primary"
      : suppliedVariant === "outlined"
        ? "outline"
        : suppliedVariant === "text"
          ? "ghost"
          : suppliedVariant;
  const metrics = actionMetrics[resolveSize(suppliedSize)];
  const link = variant === "link" && !iconOnly;
  // Compact sizes keep a 48-point touch area.
  const slop = Math.max(0, (primitive.touch.min - metrics.height) / 2);
  const content = children ?? label;
  const { palette: p, semantic, locale } = useTheme();
  const tap = useHaptics(haptic);
  const reduced = useReducedMotion();
  const blocked = !!disabled || loading;
  const busy = useMotionNumber(loading ? 1 : 0, primitive.motion.normal, false);
  const fraction = useMotionNumber(
    loading && typeof progress === "number" && Number.isFinite(progress)
      ? Math.max(0, Math.min(1, progress))
      : 0,
    primitive.motion.normal,
    false,
  );
  const determinate = typeof progress === "number" && Number.isFinite(progress);
  const solid =
    variant === "primary" ||
    variant === "gradient" ||
    variant === "destructive";
  const destructive = p.error;
  const color =
    variant === "destructive"
      ? onColor(destructive)
      : solid
        ? p.onPrimary
        : p.text;
  const background =
    variant === "destructive"
      ? destructive
      : solid
        ? p.primary
        : variant === "secondary"
          ? p.muted
          : variant === "tertiary"
            ? p.surface
            : "transparent";
  const glyph = (node: React.ReactNode) =>
    React.isValidElement<IconProps>(node) &&
    node.type === Icon &&
    !node.props.color &&
    !node.props.tone &&
    !node.props.muted
      ? React.cloneElement(node, { color })
      : node;
  const dimension = metrics.height;
  const body = iconOnly ? (
    glyph(content)
  ) : (
    <HStack
      justify={
        contentAlign === "start"
          ? "flex-start"
          : contentAlign === "between"
            ? "space-between"
            : "center"
      }
      gap={contentAlign === "center" ? 8 : 12}
    >
      {glyph(startIcon ?? icon)}
      {(typeof content === "string" || typeof content === "number") && (
        <Text
          color={color}
          weight="600"
          variant={metrics.text}
          style={link ? { textDecorationLine: "underline" } : undefined}
        >
          {typeof content === "string" || typeof content === "number"
            ? content
            : null}
        </Text>
      )}
      {typeof content !== "string" && typeof content !== "number"
        ? content
        : null}
      {glyph(endIcon)}
    </HStack>
  );
  return (
    <Pressable
      {...props}
      accessibilityRole={props.accessibilityRole ?? "button"}
      accessibilityLabel={
        props.accessibilityLabel ??
        label ??
        (typeof children === "string" ? children : undefined)
      }
      accessibilityState={{
        ...props.accessibilityState,
        disabled: blocked,
        busy: loading,
      }}
      disabled={blocked}
      hitSlop={
        props.hitSlop ?? (slop ? { top: slop, bottom: slop } : undefined)
      }
      onPress={() => {
        if (blocked) return;
        tap();
        (onPress ?? onClick)?.();
      }}
      style={({ pressed }) => [
        {
          minHeight: dimension,
          minWidth: link ? 0 : dimension,
          ...(iconOnly
            ? { height: dimension, alignItems: "center" as const }
            : {}),
          alignSelf: fullWidth ? "stretch" : "auto",
          justifyContent: "center",
          borderRadius: primitive.radius.md,
          overflow: "hidden",
          opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
          backgroundColor: background,
          borderWidth: variant === "outline" || variant === "tertiary" ? 1 : 0,
          borderColor:
            variant === "tertiary" ? p.border : semantic.controlBorder,
          paddingHorizontal:
            iconOnly || link || variant === "glass" ? 0 : metrics.padding,
          paddingVertical: iconOnly || variant === "glass" ? 0 : 6,
        },
        style,
      ]}
    >
      {variant === "gradient" && (
        <LinearGradient
          colors={[p.primary, p.secondary] as [string, string]}
          style={StyleSheet.absoluteFill}
        />
      )}
      <View
        style={{
          justifyContent: "center",
          ...(iconOnly
            ? { alignItems: "center" as const, minWidth: dimension }
            : {}),
        }}
      >
        <Animated.View
          pointerEvents={loading ? "none" : "auto"}
          accessibilityElementsHidden={loading}
          aria-hidden={loading}
          importantForAccessibility={loading ? "no-hide-descendants" : "auto"}
          style={{
            opacity: busy.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0],
            }),
          }}
        >
          {variant === "glass" ? (
            <Surface glass padding={10} radius={12}>
              {body}
            </Surface>
          ) : (
            body
          )}
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          accessibilityElementsHidden={!loading}
          aria-hidden={!loading}
          importantForAccessibility={loading ? "auto" : "no-hide-descendants"}
          style={[
            StyleSheet.absoluteFill,
            { opacity: busy, justifyContent: "center", alignItems: "center" },
          ]}
        >
          {loading &&
            (determinate ? (
              <Text color={color} weight="600">
                {Math.round(Math.max(0, Math.min(1, progress ?? 0)) * 100)}%
              </Text>
            ) : (
              <HStack gap={6} justify="center">
                {!reduced && <ActivityIndicator color={color} aria-hidden />}
                {(!iconOnly || reduced) && (
                  <Text color={color} weight="600" numberOfLines={1}>
                    {iconOnly
                      ? "…"
                      : (loadingLabel ??
                        (typeof content === "string"
                          ? content
                          : locale === "hi-IN"
                            ? "लोड हो रहा है…"
                            : "Loading…"))}
                  </Text>
                )}
              </HStack>
            ))}
        </Animated.View>
      </View>
      {loading && determinate && (
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 3,
            backgroundColor: color,
            width: fraction.interpolate({
              inputRange: [0, 1],
              outputRange: ["0%", "100%"],
            }),
          }}
        />
      )}
    </Pressable>
  );
}
