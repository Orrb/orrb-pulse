import React from "react";
import {
  Animated,
  Image,
  StyleSheet,
  type ImageSourcePropType,
  type NativeSyntheticEvent,
} from "react-native";
import { onColor, primitive, type Palette } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import { MotionPressable, useMotionNumber } from "../../../motion";
import { Box, Text } from "../../foundations";
import { Icon } from "../../icons";
import { Badge } from "../Badge";
import { badgeColor } from "../Badge/Badge.styles";
import {
  avatarDimension,
  avatarRadius,
  coverFrame,
  initialsOf,
  markerLayout,
} from "./Avatar.styles";
import type { AvatarProps, AvatarStatus } from "./Avatar.types";

const statusCopy: Record<AvatarStatus, { en: string; hi: string }> = {
  online: { en: "online", hi: "ऑनलाइन" },
  offline: { en: "offline", hi: "ऑफलाइन" },
  away: { en: "away", hi: "दूर" },
  busy: { en: "busy", hi: "व्यस्त" },
};
const statusColor = (p: Palette, status: AvatarStatus) =>
  status === "online"
    ? p.success
    : status === "away"
      ? p.warning
      : status === "busy"
        ? p.error
        : p.secondary;

/** Native reports the source size; the web event carries the image element. */
function loadedRatio(event: NativeSyntheticEvent<unknown>) {
  const native = event?.nativeEvent as
    | {
        source?: { width?: number; height?: number };
        target?: { naturalWidth?: number; naturalHeight?: number };
      }
    | undefined;
  const width = native?.source?.width ?? native?.target?.naturalWidth;
  const height = native?.source?.height ?? native?.target?.naturalHeight;
  return width && height ? width / height : undefined;
}

function AvatarImage({
  source,
  size,
  position,
  onLoad,
  onError,
}: {
  source: ImageSourcePropType;
  size: number;
  position: AvatarProps["imagePosition"];
  onLoad: () => void;
  onError: AvatarProps["onImageError"];
}) {
  const [loaded, setLoaded] = React.useState(false);
  const [ratio, setRatio] = React.useState<number>();
  const opacity = useMotionNumber(loaded ? 1 : 0, primitive.motion.normal);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
      <Box style={coverFrame(size, ratio, position)}>
        <Image
          source={source}
          resizeMode="cover"
          accessible={false}
          onLoad={(event) => {
            setRatio(loadedRatio(event));
            setLoaded(true);
            onLoad();
          }}
          onError={onError}
          style={{ width: "100%", height: "100%" }}
        />
      </Box>
    </Animated.View>
  );
}

export function Avatar({
  name,
  source,
  src,
  size = "medium",
  shape = "circle",
  imagePosition = "center",
  initials,
  fallbackIcon = "user",
  verified = false,
  status,
  bordered = false,
  appearance = "fill",
  withBadge = false,
  badgeProps,
  customColor,
  avatarColor,
  onPress,
  disabled = false,
  accessibilityLabel,
  onImageLoad,
  onImageError,
  testID,
  dataTestId,
  style,
}: AvatarProps) {
  const { palette: p, semantic, locale } = useTheme();
  const image = source ?? (src ? { uri: src } : undefined);
  const imageKey = image ? JSON.stringify(image) : "";
  const [result, setResult] = React.useState({ key: "", state: "" });
  const state = result.key === imageKey ? result.state : "";
  const d = avatarDimension(size);
  const radius = avatarRadius(d, shape);
  const letters = initialsOf(name, initials);
  const fill =
    customColor?.bgColor ??
    (avatarColor ? badgeColor(p, "neutral", avatarColor) : p.muted);
  const foreground =
    customColor?.color ??
    (/^#[0-9a-f]{6}$/i.test(fill) ? onColor(fill, "#FFFFFF", p.text) : p.text);
  const fontSize = Math.max(
    10,
    Math.round(d * (Array.from(letters).length > 2 ? 0.3 : 0.38)),
  );
  const ring = bordered || appearance !== "fill";
  const marker = markerLayout(d, shape);
  const markerStyle = {
    position: "absolute" as const,
    right: marker.inset,
    width: marker.size,
    height: marker.size,
    borderRadius: marker.size / 2,
    borderWidth: marker.size < 14 ? 1.5 : 2,
    borderColor: p.surface,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  };
  const body = (
    <Box style={{ width: d, height: d }}>
      <Box
        style={{
          width: d,
          height: d,
          borderRadius: radius,
          overflow: "hidden",
          backgroundColor: fill,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {state !== "loaded" &&
          (letters ? (
            <Text
              weight="600"
              color={foreground}
              align="center"
              allowFontScaling={false}
              numberOfLines={1}
              style={{
                fontSize,
                lineHeight: Math.round(fontSize * 1.2),
                includeFontPadding: false,
                textAlignVertical: "center",
              }}
            >
              {letters}
            </Text>
          ) : (
            <Icon
              name={fallbackIcon}
              size={Math.round(d * 0.5)}
              color={foreground}
            />
          ))}
        {image && state !== "failed" && (
          <AvatarImage
            key={imageKey}
            source={image}
            size={d}
            position={imagePosition}
            onLoad={() => {
              setResult({ key: imageKey, state: "loaded" });
              onImageLoad?.();
            }}
            onError={(event) => {
              setResult({ key: imageKey, state: "failed" });
              onImageError?.(event);
            }}
          />
        )}
        <Box
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            {
              borderRadius: radius,
              borderWidth: ring ? 2 : StyleSheet.hairlineWidth,
              borderColor:
                appearance === "strokeLight"
                  ? "#FFFFFF"
                  : appearance === "strokeDark"
                    ? "#181A20"
                    : ring
                      ? p.surface
                      : semantic.hairline,
            },
          ]}
        />
      </Box>
      {withBadge ? (
        <Box
          style={{
            position: "absolute",
            bottom: marker.inset,
            right: marker.inset,
          }}
        >
          <Badge variant="dot" tone="success" {...badgeProps} />
        </Box>
      ) : (
        <>
          {verified && (
            <Box
              style={[
                markerStyle,
                status ? { top: marker.inset } : { bottom: marker.inset },
                { backgroundColor: p.success },
              ]}
            >
              <Icon
                name="check"
                size={Math.round(marker.size * 0.62)}
                strokeWidth={3}
                color={onColor(p.success)}
              />
            </Box>
          )}
          {status && (
            <Box
              style={[
                markerStyle,
                {
                  bottom: marker.inset,
                  backgroundColor: statusColor(p, status),
                },
              ]}
            >
              {status === "offline" && (
                <Box
                  style={{
                    width: marker.size * 0.35,
                    height: marker.size * 0.35,
                    borderRadius: marker.size,
                    backgroundColor: p.surface,
                  }}
                />
              )}
            </Box>
          )}
        </>
      )}
    </Box>
  );
  const hi = locale === "hi-IN";
  const label =
    accessibilityLabel ??
    [
      name.trim() || (hi ? "प्रोफ़ाइल" : "Profile"),
      verified && !withBadge ? (hi ? "सत्यापित" : "verified") : "",
      status && !withBadge ? statusCopy[status][hi ? "hi" : "en"] : "",
    ]
      .filter(Boolean)
      .join(", ");
  if (!onPress)
    return (
      <Box
        accessible
        accessibilityRole="image"
        accessibilityLabel={label}
        testID={testID ?? dataTestId}
        style={[{ width: d, opacity: disabled ? 0.5 : 1 }, style]}
      >
        {body}
      </Box>
    );
  return (
    <MotionPressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={label}
      testID={testID ?? dataTestId}
      style={[
        {
          minWidth: primitive.touch.min,
          minHeight: primitive.touch.min,
          borderRadius: radius,
          opacity: disabled ? 0.5 : 1,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      {body}
    </MotionPressable>
  );
}
