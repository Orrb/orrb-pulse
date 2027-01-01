import React from "react";
import { primitive } from "@orrb/pulse-designkit";
import { MotionPressable } from "../../../motion";
import { useTheme } from "../../../theme";
import { LiquidGlyph } from "../../liquid-glyph";

export type FavoriteButtonProps = {
  selected: boolean;
  /** Omit for read-only display; the parent owns the saved state and any rollback. */
  onSelectedChange?: (next: boolean) => void;
  disabled?: boolean;
  /** Required because the control is icon-only. */
  label: string;
};

export function FavoriteButton({
  selected,
  onSelectedChange,
  disabled = false,
  label,
}: FavoriteButtonProps) {
  const { palette } = useTheme();
  const inactive = disabled || !onSelectedChange;
  return (
    <MotionPressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled: inactive }}
      disabled={inactive}
      onPress={() => onSelectedChange?.(!selected)}
      hitSlop={8}
      style={{
        minWidth: primitive.touch.min,
        minHeight: primitive.touch.min,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <LiquidGlyph
        name="heart"
        size={24}
        filled={selected}
        color={palette.error}
      />
    </MotionPressable>
  );
}
