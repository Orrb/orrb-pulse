import type {
  ImageProps,
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
} from "react-native";
import type { BadgeColor, BadgeProps } from "../Badge";
import type { IconName } from "../../icons";
export type AvatarStatus = "online" | "offline" | "away" | "busy";
export type AvatarPerson = {
  id?: string;
  /** Full name; provides the initials and the accessible label. */
  name: string;
  /** Local or remote image source. */
  source?: ImageSourcePropType;
  /** Shows a verification mark. Set only from verified backend data. */
  verified?: boolean;
  /** Presence indicator. */
  status?: AvatarStatus;
};
export type AvatarProps = AvatarPerson & {
  /** Remote image URL; source takes precedence. */
  src?: string;
  /** Preset, or a diameter of at least 24 points. */
  size?: number | "xsmall" | "small" | "medium" | "large" | "xlarge";
  shape?: "circle" | "rounded" | "square";
  /** Which part of a non-square photo stays visible. */
  imagePosition?: "center" | "top" | "bottom";
  /** Replaces the initials derived from name; up to four characters. */
  initials?: string;
  /** Shown when the name has no usable letters. */
  fallbackIcon?: IconName;
  appearance?: "fill" | "strokeLight" | "strokeDark";
  /** Ring in the surface color, for overlapping avatars. */
  bordered?: boolean;
  /** Show badgeProps in the corner instead of status and verification. */
  withBadge?: boolean;
  badgeProps?: BadgeProps;
  /** Explicit fallback colors. */
  customColor?: { bgColor: string; color: string };
  avatarColor?: BadgeColor;
  /** Makes the avatar a button with a 48-point target. */
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  onImageLoad?: () => void;
  onImageError?: ImageProps["onError"];
  testID?: string;
  /** @deprecated Use testID. */
  dataTestId?: string;
  style?: StyleProp<ViewStyle>;
};
