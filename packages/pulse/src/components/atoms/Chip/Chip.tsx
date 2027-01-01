import React from "react";
import { primitive } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import { MotionPressable } from "../../../motion";
import { HStack, Label } from "../../foundations";
import { Icon, type IconProps } from "../../icons";
import type { ChipProps } from "./Chip.types";
export function Chip({
  label,
  selected = false,
  onPress,
  onRemove,
  icon,
  size = "medium",
  disabled = false,
  accessibilityLabel,
  testID,
  style,
}: ChipProps) {
  const { palette: p } = useTheme();
  const height = size === "small" ? 36 : 44;
  const hitSlop = (primitive.touch.min - height) / 2;
  const color = selected ? p.onPrimary : p.text;
  const content = (
    <HStack gap={6}>
      {React.isValidElement<IconProps>(icon) && icon.type === Icon
        ? React.cloneElement(icon, {
            color: icon.props.color ?? color,
            size: icon.props.size ?? 18,
          })
        : icon}
      <Label color={color} numberOfLines={1}>
        {label}
      </Label>
    </HStack>
  );
  const inner = {
    minHeight: height - 2,
    paddingStart: size === "small" ? 12 : 16,
    paddingEnd: onRemove ? 4 : size === "small" ? 12 : 16,
    justifyContent: "center" as const,
    flexShrink: 1,
  };
  return (
    <HStack
      gap={0}
      testID={testID}
      style={[
        {
          alignSelf: "flex-start",
          maxWidth: "100%",
          borderRadius: height / 2,
          borderWidth: 1,
          borderColor: selected ? p.primary : p.border,
          backgroundColor: selected ? p.primary : p.surface,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {onPress ? (
        <MotionPressable
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ selected, disabled }}
          disabled={disabled}
          hitSlop={{ top: hitSlop, bottom: hitSlop }}
          onPress={onPress}
          style={{ ...inner, borderRadius: height / 2 }}
        >
          {content}
        </MotionPressable>
      ) : (
        <HStack
          accessible={accessibilityLabel ? true : undefined}
          accessibilityLabel={accessibilityLabel}
          style={inner}
        >
          {content}
        </HStack>
      )}
      {onRemove && (
        <MotionPressable
          accessibilityRole="button"
          accessibilityLabel={"Remove " + label}
          accessibilityState={{ disabled }}
          disabled={disabled}
          hitSlop={{ top: hitSlop, bottom: hitSlop, right: 8 }}
          onPress={onRemove}
          style={{
            width: 36,
            minHeight: height - 2,
            borderRadius: height / 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="x" size={16} color={color} />
        </MotionPressable>
      )}
    </HStack>
  );
}
