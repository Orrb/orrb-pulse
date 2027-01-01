import React from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import { MotionPressable } from "../../../motion";
import {
  Surface,
  Stack,
  HStack,
  Divider,
  Heading,
  Text,
} from "../../foundations";
import type { CardMediaProps, CardProps } from "./Card.types";

export function Card({
  variant = "default",
  selected = false,
  disabled = false,
  onPress,
  accessibilityLabel,
  padding = primitive.spacing.lg,
  style,
  children,
  ...props
}: CardProps) {
  const { palette } = useTheme();
  const isDisabled = disabled || variant === "disabled";
  const isSelected = selected || variant === "selected";
  const surface = (
    <Surface
      {...props}
      padding={padding}
      elevated={variant === "elevated"}
      border={variant === "outlined" || isSelected ? "strong" : "subtle"}
      style={[
        isDisabled ? { opacity: 0.5 } : undefined,
        isSelected
          ? { borderColor: palette.primary, borderWidth: 2 }
          : undefined,
        style,
      ]}
    >
      {children}
    </Surface>
  );
  if (!onPress) return surface;
  return (
    <MotionPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled, selected: isSelected }}
      disabled={isDisabled}
      onPress={onPress}
    >
      {surface}
    </MotionPressable>
  );
}

export function CardMedia({
  aspectRatio = 1.6,
  leading,
  trailing,
  children,
}: CardMediaProps) {
  const { palette } = useTheme();
  const inset = primitive.spacing.md;
  return (
    <View
      style={{
        width: "100%",
        aspectRatio,
        backgroundColor: palette.muted,
      }}
    >
      {children}
      {(leading || trailing) && (
        <View
          pointerEvents="box-none"
          style={{
            position: "absolute",
            top: inset,
            left: inset,
            right: inset,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View pointerEvents="box-none">{leading}</View>
          <View pointerEvents="box-none">{trailing}</View>
        </View>
      )}
    </View>
  );
}

export function CardBody({
  children,
  style,
}: React.PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return (
    <Stack
      gap={primitive.spacing.sm}
      style={[{ padding: primitive.spacing.lg }, style]}
    >
      {children}
    </Stack>
  );
}

export function CardTitle({ children }: React.PropsWithChildren) {
  return <Heading variant="title">{children}</Heading>;
}

export function CardDescription({ children }: React.PropsWithChildren) {
  return <Text muted>{children}</Text>;
}

export function CardMetadata({ children }: React.PropsWithChildren) {
  return (
    <HStack gap={primitive.spacing.sm} style={{ flexWrap: "wrap" }}>
      {children}
    </HStack>
  );
}

export function CardFooter({ children }: React.PropsWithChildren) {
  return (
    <HStack
      gap={primitive.spacing.sm}
      style={{
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {children}
    </HStack>
  );
}

export function CardDivider() {
  return <Divider />;
}
