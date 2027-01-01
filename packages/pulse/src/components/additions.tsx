import {
  MotionPressable as Pressable,
  MotionMenu,
  motionEasing,
  motionPulseDuration,
} from "../motion";
import React from "react";
import {
  Animated,
  Platform,
  Image,
  ScrollView,
  PanResponder,
  Modal as NativeModal,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Polyline } from "react-native-svg";
import { useTheme, useReducedMotion } from "../theme";
import {
  Box,
  Stack,
  HStack,
  Surface,
  Text,
  Caption,
  Label,
  Heading,
  Backdrop,
} from "./foundations";
import { Button, CloseButton, IconButton } from "./actions";
import { Select, BottomSheet, type OverlayProps } from "./overlays";
import { Timeline } from "./display";
import { Icon } from "./icons";
import { type Coordinate } from "./media-location";
export function CountryCodePicker({
  value,
  onChange,
  countries = [
    { label: "India (+91)", value: "+91" },
    { label: "United States (+1)", value: "+1" },
    { label: "United Kingdom (+44)", value: "+44" },
    { label: "Australia (+61)", value: "+61" },
  ],
}: {
  value: string;
  onChange: (v: string) => void;
  countries?: { label: string; value: string }[];
}) {
  return (
    <Select
      label="Country code"
      options={countries}
      value={value}
      onChange={onChange}
    />
  );
}
export type RichTextBlock = {
  type: "paragraph" | "heading" | "bullet" | "quote";
  text: string;
  bold?: boolean;
};
export function RichTextViewer({ blocks }: { blocks: RichTextBlock[] }) {
  return (
    <Stack>
      {blocks.map((b, i) =>
        b.type === "heading" ? (
          <Heading key={i} variant="title">
            {b.text}
          </Heading>
        ) : (
          <Text
            key={i}
            weight={b.bold ? "700" : "400"}
            style={{ fontStyle: b.type === "quote" ? "italic" : "normal" }}
          >
            {b.type === "bullet" ? "• " : ""}
            {b.text}
          </Text>
        ),
      )}
    </Stack>
  );
}
export function ScheduleCard({
  title,
  date,
  detail,
  onPress,
}: {
  title: string;
  date: string;
  detail?: string;
  onPress?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <Icon name="calendar" />
          <Label>{date}</Label>
        </HStack>
        <Heading variant="title">{title}</Heading>
        {detail && <Caption>{detail}</Caption>}
        {onPress && (
          <Button label="View schedule" variant="outline" onPress={onPress} />
        )}
      </Stack>
    </Surface>
  );
}
export const ScheduleTimeline = Timeline;
export function NavigationBadge({ count }: { count: number }) {
  const { palette } = useTheme();
  return count > 0 ? (
    <Box
      style={{
        borderRadius: 999,
        minWidth: 22,
        paddingHorizontal: 5,
        backgroundColor: palette.primary,
      }}
    >
      <Caption color={palette.onPrimary} style={{ textAlign: "center" }}>
        {count > 99 ? "99+" : count}
      </Caption>
    </Box>
  ) : null;
}
export function Shimmer({ height = 20 }: { height?: number }) {
  const reduced = useReducedMotion(),
    { palette } = useTheme();
  const [opacity] = React.useState(() => new Animated.Value(0.4));
  React.useEffect(() => {
    if (reduced) {
      opacity.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: motionPulseDuration,
          easing: motionEasing,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: motionPulseDuration,
          easing: motionEasing,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, reduced]);
  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        opacity,
        height,
        borderRadius: 8,
        backgroundColor: palette.muted,
      }}
    />
  );
}
export function DraggableBottomSheet({
  open,
  onClose,
  title,
  children,
  footer,
  dismissible = true,
  snapPoints = [0.4, 0.75, 0.94],
}: OverlayProps & { snapPoints?: number[] }) {
  const { height } = useWindowDimensions(),
    { palette, reducedMotion } = useTheme(),
    insets = useSafeAreaInsets();
  const points = React.useMemo(() => {
    const valid = [
      ...new Set(
        snapPoints.filter((p) => Number.isFinite(p) && p >= 0.2 && p <= 1),
      ),
    ].sort((a, b) => a - b);
    return valid.length ? valid : [0.6];
  }, [snapPoints]);
  const [index, setIndex] = React.useState(0),
    [offset] = React.useState(() => new Animated.Value(0));
  React.useEffect(() => {
    setIndex((i) => Math.min(i, points.length - 1));
  }, [points.length]);
  const fraction =
    points[Math.max(0, Math.min(index, points.length - 1))] ?? 0.6;
  const drag = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dy) > 10 && Math.abs(g.dy) > Math.abs(g.dx),
        onPanResponderMove: (_, g) =>
          offset.setValue(Math.max(-height * 0.3, Math.min(140, g.dy))),
        onPanResponderRelease: (_, g) => {
          if (g.dy > 100 && index === 0 && dismissible) onClose();
          else if (g.dy > 40) setIndex((v) => Math.max(0, v - 1));
          else if (g.dy < -40)
            setIndex((v) => Math.min(points.length - 1, v + 1));
          Animated.timing(offset, {
            toValue: 0,
            duration: reducedMotion ? 0 : 200,
            easing: motionEasing,
            useNativeDriver: Platform.OS !== "web",
          }).start();
        },
        onPanResponderTerminate: () => offset.setValue(0),
      }),
    [height, index, points.length, onClose, dismissible, offset, reducedMotion],
  );
  return (
    <NativeModal
      transparent
      visible={open}
      animationType={reducedMotion ? "none" : "slide"}
      onRequestClose={dismissible ? onClose : () => {}}
    >
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        {dismissible && <Backdrop onPress={onClose} />}
        <Animated.View
          accessibilityViewIsModal
          style={{
            height: height * fraction,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            overflow: "hidden",
            backgroundColor: palette.surface,
            transform: [{ translateY: offset }],
            padding: 16,
            paddingBottom: Math.max(16, insets.bottom),
          }}
        >
          <View
            {...drag.panHandlers}
            style={{ alignItems: "center", minHeight: 44 }}
          >
            <Box
              style={{
                height: 4,
                width: 40,
                borderRadius: 2,
                backgroundColor: palette.border,
              }}
            />
            <Caption>Drag to resize</Caption>
          </View>
          <HStack justify="space-between">
            <Heading variant="title">{title}</Heading>
            {dismissible && <CloseButton onPress={onClose} />}
          </HStack>
          <HStack>
            <Button
              label="Smaller"
              variant="ghost"
              disabled={index === 0}
              onPress={() => setIndex((v) => Math.max(0, v - 1))}
            />
            <Button
              label="Larger"
              variant="ghost"
              disabled={index >= points.length - 1}
              onPress={() =>
                setIndex((v) => Math.min(points.length - 1, v + 1))
              }
            />
          </HStack>
          <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
          {footer}
        </Animated.View>
      </View>
    </NativeModal>
  );
}
export function FullScreenOverlay({
  open,
  onClose,
  title,
  children,
}: OverlayProps) {
  return (
    <BottomSheet title={title} open={open} onClose={onClose} fullScreen>
      {children}
    </BottomSheet>
  );
}
export function Popover({
  label,
  children,
}: React.PropsWithChildren<{ label: string }>) {
  const [open, set] = React.useState(false);
  return (
    <Stack>
      <Button
        label={label}
        accessibilityState={{ expanded: open }}
        variant="outline"
        onPress={() => set((v) => !v)}
      />
      <MotionMenu open={open}>
        <Surface elevated>{children}</Surface>
      </MotionMenu>
    </Stack>
  );
}
export function ZoomableImage({
  source,
  label,
}: {
  source: ImageSourcePropType;
  label: string;
}) {
  const [scale, setScale] = React.useState(1);
  return (
    <Stack>
      <ScrollView horizontal>
        <ScrollView nestedScrollEnabled>
          <Image
            accessibilityLabel={label}
            accessible
            source={source}
            resizeMode="contain"
            style={{ width: 300 * scale, height: 300 * scale }}
          />
        </ScrollView>
      </ScrollView>
      <HStack>
        <Button
          label="Zoom out"
          disabled={scale <= 1}
          onPress={() => setScale((v) => Math.max(1, v - 0.25))}
          variant="outline"
        />
        <Button
          label="Zoom in"
          disabled={scale >= 3}
          onPress={() => setScale((v) => Math.min(3, v + 0.25))}
          variant="outline"
        />
      </HStack>
    </Stack>
  );
}
export function MapMarker({
  label,
  kind = "waypoint",
  onPress,
}: {
  label: string;
  kind?: "pickup" | "dropoff" | "driver" | "waypoint";
  onPress?: () => void;
}) {
  const { palette } = useTheme();
  const color =
    kind === "pickup"
      ? palette.success
      : kind === "driver"
        ? palette.info
        : palette.text;
  const content = (
    <Stack align="center" gap={2}>
      <Box
        style={{
          backgroundColor: palette.surface,
          borderRadius: 16,
          padding: 6,
          borderWidth: 2,
          borderColor: color,
        }}
      >
        <Icon name={kind === "driver" ? "car" : "map-pin"} color={color} />
      </Box>
      <Caption>{label}</Caption>
    </Stack>
  );
  return onPress ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
    >
      {content}
    </Pressable>
  ) : (
    content
  );
}
export function PickupMarker(
  p: Omit<React.ComponentProps<typeof MapMarker>, "kind">,
) {
  return <MapMarker {...p} kind="pickup" />;
}
export function DropOffMarker(
  p: Omit<React.ComponentProps<typeof MapMarker>, "kind">,
) {
  return <MapMarker {...p} kind="dropoff" />;
}
export function WaypointMarker(
  p: Omit<React.ComponentProps<typeof MapMarker>, "kind">,
) {
  return <MapMarker {...p} kind="waypoint" />;
}
export function DriverLocationMarker(
  p: Omit<React.ComponentProps<typeof MapMarker>, "kind">,
) {
  return <MapMarker {...p} kind="driver" />;
}
export function RoutePolyline({
  coordinates,
  label = "Schematic route preview",
}: {
  coordinates: Coordinate[];
  label?: string;
}) {
  const { palette } = useTheme();
  const minX = Math.min(...coordinates.map((c) => c.longitude)),
    maxX = Math.max(...coordinates.map((c) => c.longitude)),
    minY = Math.min(...coordinates.map((c) => c.latitude)),
    maxY = Math.max(...coordinates.map((c) => c.latitude));
  const xy = coordinates
    .map(
      (c) =>
        `${12 + (296 * (c.longitude - minX)) / (maxX - minX || 1)},${108 - (96 * (c.latitude - minY)) / (maxY - minY || 1)}`,
    )
    .join(" ");
  return (
    <Svg
      width="100%"
      height={120}
      viewBox="0 0 320 120"
      accessibilityLabel={label}
      accessible
    >
      <Polyline
        points={xy}
        fill="none"
        stroke={palette.info}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export function RoutePreview({
  origin,
  destination,
  coordinates,
}: {
  origin: string;
  destination: string;
  coordinates: Coordinate[];
}) {
  return (
    <Surface>
      <Stack>
        <Caption>Schematic route · not a map</Caption>
        <HStack justify="space-between">
          <PickupMarker label={origin} />
          <DropOffMarker label={destination} />
        </HStack>
        <RoutePolyline coordinates={coordinates} />
      </Stack>
    </Surface>
  );
}
export function MapControls({
  onZoomIn,
  onZoomOut,
  onCenter,
}: {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onCenter: () => void;
}) {
  return (
    <Stack>
      <IconButton
        label="Zoom in"
        icon={<Icon name="plus" />}
        onPress={onZoomIn}
        variant="secondary"
      />
      <IconButton
        label="Zoom out"
        icon={<Icon name="minus" />}
        onPress={onZoomOut}
        variant="secondary"
      />
      <IconButton
        label="Center"
        icon={<Icon name="location" />}
        onPress={onCenter}
        variant="secondary"
      />
    </Stack>
  );
}
export function DocumentPreview({
  name,
  onOpen,
  mimeType,
}: {
  name: string;
  onOpen: () => void;
  mimeType?: string;
}) {
  return (
    <Surface>
      <Stack>
        <Label>{name}</Label>
        <Caption>{mimeType ?? "Document"}</Caption>
        <Button label="Open document" variant="outline" onPress={onOpen} />
      </Stack>
    </Surface>
  );
}

// Native modal portal; content deliberately uses the OS modal layer rather than a DOM portal.
export function Portal({
  open,
  onClose,
  children,
}: React.PropsWithChildren<{ open: boolean; onClose: () => void }>) {
  return (
    <NativeModal transparent visible={open} onRequestClose={onClose}>
      <View style={{ flex: 1 }}>{children}</View>
    </NativeModal>
  );
}
export function StickyContainer({
  header,
  children,
}: React.PropsWithChildren<{ header: React.ReactNode }>) {
  return (
    <ScrollView stickyHeaderIndices={[0]} keyboardShouldPersistTaps="handled">
      <Surface radius={0}>{header}</Surface>
      <Stack padding={16}>{children}</Stack>
    </ScrollView>
  );
}
export function CollapsibleHeader({
  title,
  children,
  initiallyExpanded = true,
}: React.PropsWithChildren<{ title: string; initiallyExpanded?: boolean }>) {
  const [expanded, setExpanded] = React.useState(initiallyExpanded);
  return (
    <Surface>
      <Stack>
        <HStack justify="space-between">
          <Heading variant="title">{title}</Heading>
          <Button
            variant="ghost"
            label={expanded ? "Collapse" : "Expand"}
            accessibilityState={{ expanded }}
            onPress={() => setExpanded((v) => !v)}
          />
        </HStack>
        {expanded && children}
      </Stack>
    </Surface>
  );
}
