import type React from "react";
import type { SurfaceProps } from "../../foundations";

export type CardVariant =
  "default" | "outlined" | "elevated" | "selected" | "disabled";

export type CardProps = Omit<
  SurfaceProps,
  "elevated" | "surfaceTone" | "border"
> & {
  variant?: CardVariant;
  selected?: boolean;
  disabled?: boolean;
  /** Makes the whole card a single button; omit for static cards. */
  onPress?: () => void;
  accessibilityLabel?: string;
};

export type CardMediaProps = React.PropsWithChildren<{
  /** Width divided by height. */
  aspectRatio?: number;
  /** Overlay content pinned to the top-left edge. */
  leading?: React.ReactNode;
  /** Overlay content pinned to the top-right edge. */
  trailing?: React.ReactNode;
}>;
