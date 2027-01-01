import React from "react";
import {
  Animated,
  Platform,
  StyleSheet,
  Image,
  PanResponder,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
  type GestureResponderEvent,
} from "react-native";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import { useVideoPlayer, VideoView, type VideoSource } from "expo-video";
import { useTheme, useReducedMotion } from "../theme";
import { motionEasing, MotionEntrance } from "../motion";
import { primitive } from "@orrb/pulse-designkit";
import { Button } from "./actions";
import {
  Box,
  Caption,
  HStack,
  Label,
  Stack,
  Surface,
  Text,
} from "./foundations";
import {
  clamp,
  clampPosition,
  cropRect,
  distanceBetween,
  zoomBounds,
  type Bounds,
  type CropRect,
  type Point,
} from "./gesture-math";

export type DraggableItemProps = React.PropsWithChildren<{
  label?: string;
  position?: Point;
  defaultPosition?: Point;
  bounds?: Bounds;
  axis?: "x" | "y" | "both";
  disabled?: boolean;
  step?: number;
  onDragStart?: () => void;
  onDrag?: (position: Point) => void;
  onDragEnd?: (position: Point) => void;
  /** Fired when the OS interrupts a drag; no position is committed. */
  onDragCancel?: () => void;
  onPositionChange?: (position: Point) => void;
  style?: StyleProp<ViewStyle>;
  showControls?: boolean;
}>;
const zero = { x: 0, y: 0 };
const defaultBounds: Bounds = { minX: -160, maxX: 160, minY: -120, maxY: 120 };
export function DraggableItem({
  children,
  label = "Draggable item",
  position,
  defaultPosition = zero,
  bounds = defaultBounds,
  axis = "both",
  disabled = false,
  step = 16,
  onDragStart,
  onDrag,
  onDragEnd,
  onDragCancel,
  onPositionChange,
  style,
  showControls = true,
}: DraggableItemProps) {
  const { palette, locale } = useTheme();
  const reduced = useReducedMotion();
  const nudge = Number.isFinite(step) ? Math.max(1, step) : 16;
  const [local, setLocal] = React.useState(defaultPosition);
  const current = clampPosition(position ?? local, bounds);
  const start = React.useRef(current);
  const final = React.useRef(current);
  const [dragging, setDragging] = React.useState(false);
  const animated = React.useRef(new Animated.ValueXY(current)).current;
  React.useEffect(() => {
    if (dragging) return;
    if (reduced) {
      animated.setValue(current);
      return;
    }
    const animation = Animated.timing(animated, {
      toValue: current,
      duration: primitive.motion.normal,
      easing: motionEasing,
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start();
    return () => animation.stop();
  }, [animated, current.x, current.y, dragging, reduced]);
  const constrain = (p: Point, base: Point) =>
    clampPosition(
      { x: axis === "y" ? base.x : p.x, y: axis === "x" ? base.y : p.y },
      bounds,
    );
  function commit(p: Point) {
    if (disabled) return;
    if (position === undefined) setLocal(p);
    onPositionChange?.(p);
    onDragEnd?.(p);
  }
  const responder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) =>
      !disabled &&
      Math.hypot(axis === "y" ? 0 : g.dx, axis === "x" ? 0 : g.dy) > 5,
    onPanResponderGrant: () => {
      animated.stopAnimation();
      start.current = current;
      final.current = current;
      setDragging(true);
      onDragStart?.();
    },
    onPanResponderMove: (_, g) => {
      const p = constrain(
        { x: start.current.x + g.dx, y: start.current.y + g.dy },
        start.current,
      );
      final.current = p;
      animated.setValue(p);
      onDrag?.(p);
    },
    onPanResponderRelease: () => {
      setDragging(false);
      commit(final.current);
    },
    onPanResponderTerminate: () => {
      setDragging(false);
      animated.setValue(current);
      onDragCancel?.();
    },
  });
  function move(dx: number, dy: number) {
    if (!disabled)
      commit(constrain({ x: current.x + dx, y: current.y + dy }, current));
  }
  return (
    <Stack>
      <View
        style={[
          {
            minHeight: 56,
            minWidth: 0,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            borderRadius: primitive.radius.md,
            backgroundColor: palette.muted,
          },
          style,
        ]}
      >
        <Animated.View
          {...responder.panHandlers}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          accessibilityState={{ disabled }}
          aria-valuetext={`X ${Math.round(current.x)}, Y ${Math.round(current.y)}`}
          accessibilityValue={{
            text: `X ${Math.round(current.x)}, Y ${Math.round(current.y)}`,
          }}
          accessibilityActions={[
            { name: "increment", label: "Move forward" },
            { name: "decrement", label: "Move backward" },
          ]}
          onAccessibilityAction={(e) => {
            const n = e.nativeEvent.actionName === "increment" ? nudge : -nudge;
            move(axis === "y" ? 0 : n, axis === "y" ? n : 0);
          }}
          style={{
            minHeight: 44,
            justifyContent: "center",
            maxWidth: "100%",
            transform: animated.getTranslateTransform(),
          }}
        >
          {children}
        </Animated.View>
      </View>
      {showControls && (
        <Stack gap={4}>
          <Caption>
            {label} · X {Math.round(current.x)} · Y {Math.round(current.y)}
          </Caption>
          <HStack style={{ flexWrap: "wrap" }} gap={4}>
            {axis !== "y" && (
              <>
                <Button
                  label={locale === "hi-IN" ? "बाएँ" : "Left"}
                  accessibilityLabel="Move left"
                  disabled={disabled}
                  variant="outline"
                  onPress={() => move(-nudge, 0)}
                />
                <Button
                  label={locale === "hi-IN" ? "दाएँ" : "Right"}
                  accessibilityLabel="Move right"
                  disabled={disabled}
                  variant="outline"
                  onPress={() => move(nudge, 0)}
                />
              </>
            )}
            {axis !== "x" && (
              <>
                <Button
                  label={locale === "hi-IN" ? "ऊपर" : "Up"}
                  accessibilityLabel="Move up"
                  disabled={disabled}
                  variant="outline"
                  onPress={() => move(0, -nudge)}
                />
                <Button
                  label={locale === "hi-IN" ? "नीचे" : "Down"}
                  accessibilityLabel="Move down"
                  disabled={disabled}
                  variant="outline"
                  onPress={() => move(0, nudge)}
                />
              </>
            )}
            <Button
              label="Reset"
              accessibilityLabel="Reset position"
              disabled={disabled}
              variant="ghost"
              onPress={() => commit(constrain(defaultPosition, current))}
            />
          </HStack>
        </Stack>
      )}
    </Stack>
  );
}

export type PinchToZoomProps = React.PropsWithChildren<{
  source?: ImageSourcePropType;
  label?: string;
  minScale?: number;
  maxScale?: number;
  initialScale?: number;
  /** Disable direct gestures and adjustment controls. */
  disabled?: boolean;
  zoomStep?: number;
  height?: number;
  onScaleChange?: (scale: number) => void;
  showControls?: boolean;
  style?: StyleProp<ViewStyle>;
}>;
function touches(event: GestureResponderEvent): Point[] {
  return event.nativeEvent.touches.map((t) => ({ x: t.pageX, y: t.pageY }));
}
export function PinchToZoom({
  source,
  children,
  label = "Zoomable image",
  minScale = 1,
  maxScale = 4,
  initialScale = 1,
  disabled = false,
  zoomStep = 0.25,
  height = 240,
  onScaleChange,
  showControls = true,
  style,
}: PinchToZoomProps) {
  const { palette, locale } = useTheme();
  const lo = Math.max(1, Number.isFinite(minScale) ? minScale : 1),
    hi = Math.max(lo, Number.isFinite(maxScale) ? maxScale : 4);
  const step = Number.isFinite(zoomStep) && zoomStep > 0 ? zoomStep : 0.25;
  const [scale, setScale] = React.useState(clamp(initialScale, lo, hi)),
    [offset, setOffset] = React.useState<Point>(zero),
    [size, setSize] = React.useState({ width: 1, height });
  const latest = React.useRef({ scale, offset });
  latest.current = { scale, offset };
  const gesture = React.useRef<{
    distance: number;
    scale: number;
    offset: Point;
    dx: number;
    dy: number;
  } | null>(null);
  React.useEffect(() => {
    setScale((v) => clamp(v, lo, hi));
    setOffset((p) =>
      clampPosition(
        p,
        zoomBounds(
          clamp(latest.current.scale, lo, hi),
          size.width,
          size.height,
        ),
      ),
    );
  }, [lo, hi, size.width, size.height]);
  const apply = (s: number, p: Point) => {
    if (disabled) return;
    const v = clamp(s, lo, hi),
      position = clampPosition(p, zoomBounds(v, size.width, size.height));
    latest.current = { scale: v, offset: position };
    setScale(v);
    setOffset(position);
    onScaleChange?.(v);
  };
  const begin = (e: GestureResponderEvent, dx: number, dy: number) => {
    const ts = touches(e);
    gesture.current = {
      distance: ts.length >= 2 ? distanceBetween(ts[0]!, ts[1]!) : 0,
      scale: latest.current.scale,
      offset: latest.current.offset,
      dx,
      dy,
    };
  };
  const responder = PanResponder.create({
    onStartShouldSetPanResponder: (e) => !disabled && touches(e).length >= 2,
    onMoveShouldSetPanResponder: (e, g) =>
      !disabled &&
      (touches(e).length >= 2 ||
        (latest.current.scale > 1 && Math.hypot(g.dx, g.dy) > 6)),
    onPanResponderGrant: (e, g) => begin(e, g.dx, g.dy),
    onPanResponderMove: (e, g) => {
      const ts = touches(e),
        prev = gesture.current;
      if (!prev) return;
      if (ts.length >= 2) {
        const d = distanceBetween(ts[0]!, ts[1]!);
        if (prev.distance <= 0) {
          begin(e, g.dx, g.dy);
          return;
        }
        apply((prev.scale * d) / prev.distance, prev.offset);
      } else {
        if (prev.distance > 0) {
          begin(e, g.dx, g.dy);
          return;
        }
        apply(prev.scale, {
          x: prev.offset.x + g.dx - prev.dx,
          y: prev.offset.y + g.dy - prev.dy,
        });
      }
    },
    onPanResponderRelease: () => {
      gesture.current = null;
    },
    onPanResponderTerminate: () => {
      gesture.current = null;
    },
  });
  const zoom = (n: number) => apply(scale + n, offset);
  return (
    <Stack>
      <Box
        {...responder.panHandlers}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        accessibilityValue={{ text: `${Math.round(scale * 100)}% zoom` }}
        accessibilityActions={[
          { name: "increment", label: "Zoom in" },
          { name: "decrement", label: "Zoom out" },
        ]}
        onAccessibilityAction={(e) =>
          zoom(e.nativeEvent.actionName === "increment" ? step : -step)
        }
        onLayout={(e) => setSize(e.nativeEvent.layout)}
        style={[
          {
            height: Number.isFinite(height) ? Math.max(48, height) : 240,
            overflow: "hidden",
            borderRadius: primitive.radius.md,
            backgroundColor: palette.muted,
          },
          style,
        ]}
      >
        <Box
          style={{
            flex: 1,
            transform: [
              { translateX: offset.x },
              { translateY: offset.y },
              { scale },
            ],
          }}
        >
          {source ? (
            <Image
              source={source}
              accessibilityLabel={label}
              resizeMode="contain"
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            children
          )}
        </Box>
      </Box>
      {showControls && (
        <HStack justify="space-between" style={{ flexWrap: "wrap" }}>
          <Button
            label="−"
            accessibilityLabel="Zoom out"
            disabled={disabled || scale <= lo}
            variant="outline"
            onPress={() => zoom(-step)}
          />
          <Label>{Math.round(scale * 100)}%</Label>
          <Button
            label="+"
            accessibilityLabel="Zoom in"
            disabled={disabled || scale >= hi}
            variant="outline"
            onPress={() => zoom(step)}
          />
          <Button
            label={locale === "hi-IN" ? "रीसेट" : "Reset"}
            disabled={disabled}
            accessibilityLabel="Reset zoom"
            variant="ghost"
            onPress={() => apply(initialScale, zero)}
          />
        </HStack>
      )}
    </Stack>
  );
}
export type CropResult = {
  uri: string;
  width: number;
  height: number;
  rect: CropRect;
};
export type ImageCropperProps = {
  uri: string;
  imageWidth?: number;
  imageHeight?: number;
  aspectRatio?: number;
  quality?: number;
  onCrop: (result: CropResult) => void;
  onCancel?: () => void;
  onError?: (message: string) => void;
  label?: string;
  previewHeight?: number;
  /** Preserve transparency when exporting PNG. JPEG is the compatibility default. */
  format?: "jpeg" | "png";
};
export function ImageCropper({
  uri,
  imageWidth,
  imageHeight,
  aspectRatio,
  quality = 0.9,
  onCrop,
  onCancel,
  onError,
  label = "Crop image",
  previewHeight = 230,
  format = "jpeg",
}: ImageCropperProps) {
  const { palette, locale } = useTheme();
  const validDimensions = Boolean(
    imageWidth &&
    imageHeight &&
    Number.isFinite(imageWidth) &&
    Number.isFinite(imageHeight) &&
    imageWidth > 0 &&
    imageHeight > 0,
  );
  const [dimensions, setDimensions] = React.useState<{
    width: number;
    height: number;
  } | null>(
    validDimensions ? { width: imageWidth!, height: imageHeight! } : null,
  );
  const [center, setCenter] = React.useState<Point>({ x: 0.5, y: 0.5 }),
    [fraction, setFraction] = React.useState(0.8),
    [viewport, setViewport] = React.useState({
      width: 0,
      height: previewHeight,
    }),
    [busy, setBusy] = React.useState(false),
    [error, setError] = React.useState("");
  const saving = React.useRef(false);
  const start = React.useRef(center),
    generation = React.useRef(0),
    mounted = React.useRef(true);
  const errorHandler = React.useRef(onError);
  errorHandler.current = onError;
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  React.useEffect(() => {
    let active = true;
    generation.current++;
    setError("");
    setCenter({ x: 0.5, y: 0.5 });
    setFraction(0.8);
    saving.current = false;
    setBusy(false);
    if (validDimensions) {
      setDimensions({ width: imageWidth!, height: imageHeight! });
    } else {
      setDimensions(null);
      Image.getSize(
        uri,
        (width, height) => {
          if (
            active &&
            width > 0 &&
            height > 0 &&
            Number.isFinite(width) &&
            Number.isFinite(height)
          )
            setDimensions({ width, height });
        },
        () => {
          if (active) {
            const msg = "Unable to read image";
            setError(msg);
            errorHandler.current?.(msg);
          }
        },
      );
    }
    return () => {
      active = false;
    };
  }, [uri, imageWidth, imageHeight, validDimensions]);
  const ratio = dimensions
    ? Math.min(
        viewport.width / dimensions.width,
        viewport.height / dimensions.height,
      )
    : 0;
  const iw = dimensions ? dimensions.width * ratio : 0,
    ih = dimensions ? dimensions.height * ratio : 0;
  const rect = dimensions
    ? cropRect(
        dimensions.width,
        dimensions.height,
        aspectRatio,
        fraction,
        center,
      )
    : null;
  function adjust(x: number, y: number) {
    setCenter((p) => ({ x: clamp(p.x + x, 0, 1), y: clamp(p.y + y, 0, 1) }));
  }
  const responder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => !busy && Math.hypot(g.dx, g.dy) > 4,
    onPanResponderGrant: () => {
      start.current = center;
    },
    onPanResponderMove: (_, g) =>
      setCenter({
        x: clamp(start.current.x + g.dx / Math.max(1, iw), 0, 1),
        y: clamp(start.current.y + g.dy / Math.max(1, ih), 0, 1),
      }),
  });
  async function save() {
    if (!rect || busy || saving.current) return;
    saving.current = true;
    const id = generation.current;
    setBusy(true);
    setError("");
    try {
      const result = await manipulateAsync(uri, [{ crop: rect }], {
        compress: clamp(quality, 0, 1),
        format: format === "png" ? SaveFormat.PNG : SaveFormat.JPEG,
      });
      if (mounted.current && id === generation.current)
        onCrop({ ...result, rect });
    } catch {
      if (mounted.current && id === generation.current) {
        const msg = "Unable to crop image";
        setError(msg);
        onError?.(msg);
      }
    } finally {
      if (mounted.current && id === generation.current) {
        saving.current = false;
        setBusy(false);
      }
    }
  }
  return (
    <Surface>
      <Stack>
        <Label>{label}</Label>
        <Box
          onLayout={(e) => setViewport(e.nativeEvent.layout)}
          style={{
            height: Number.isFinite(previewHeight)
              ? Math.max(80, previewHeight)
              : 230,
            borderRadius: primitive.radius.md,
            backgroundColor: palette.muted,
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={{ uri }}
            resizeMode="contain"
            accessibilityLabel="Original image"
            style={{ width: "100%", height: "100%" }}
          />
          {rect && ratio > 0 && (
            <>
              {(() => {
                const left = (viewport.width - iw) / 2 + rect.originX * ratio,
                  top = (viewport.height - ih) / 2 + rect.originY * ratio,
                  right = left + rect.width * ratio,
                  bottom = top + rect.height * ratio;
                return [
                  { left: 0, top: 0, width: viewport.width, height: top },
                  {
                    left: 0,
                    top: bottom,
                    width: viewport.width,
                    height: Math.max(0, viewport.height - bottom),
                  },
                  { left: 0, top, width: left, height: bottom - top },
                  {
                    left: right,
                    top,
                    width: Math.max(0, viewport.width - right),
                    height: bottom - top,
                  },
                ].map((area, i) => (
                  <View
                    key={i}
                    pointerEvents="none"
                    style={{
                      position: "absolute",
                      backgroundColor: "rgba(0,0,0,0.55)",
                      ...area,
                    }}
                  />
                ));
              })()}
              <Box
                {...responder.panHandlers}
                accessible
                accessibilityRole="adjustable"
                accessibilityLabel="Crop selection"
                accessibilityValue={{
                  text: `${rect.width} by ${rect.height} pixels`,
                }}
                style={{
                  position: "absolute",
                  width: rect.width * ratio,
                  height: rect.height * ratio,
                  left: (viewport.width - iw) / 2 + rect.originX * ratio,
                  top: (viewport.height - ih) / 2 + rect.originY * ratio,
                  borderColor: "#FFFFFF",
                  borderWidth: 2,
                  backgroundColor: "rgba(255,255,255,0.10)",
                }}
              >
                {[1, 2].map((i) => (
                  <React.Fragment key={i}>
                    <View
                      pointerEvents="none"
                      style={{
                        position: "absolute",
                        left: `${(i * 100) / 3}%`,
                        top: 0,
                        bottom: 0,
                        width: StyleSheet.hairlineWidth,
                        backgroundColor: "rgba(255,255,255,0.75)",
                      }}
                    />
                    <View
                      pointerEvents="none"
                      style={{
                        position: "absolute",
                        top: `${(i * 100) / 3}%`,
                        left: 0,
                        right: 0,
                        height: StyleSheet.hairlineWidth,
                        backgroundColor: "rgba(255,255,255,0.75)",
                      }}
                    />
                  </React.Fragment>
                ))}
              </Box>
            </>
          )}
        </Box>
        {rect ? (
          <Caption>
            {rect.width} × {rect.height} px · drag or use arrows to move
          </Caption>
        ) : (
          <Caption>Loading image…</Caption>
        )}
        {error && <Text tone="error">{error}</Text>}
        <HStack gap={8}>
          <Button
            label="Smaller"
            disabled={busy || !rect || fraction <= 0.1}
            variant="outline"
            style={{ flex: 1 }}
            onPress={() => setFraction((v) => clamp(v - 0.1, 0.1, 1))}
          />
          <Button
            label="Larger"
            disabled={busy || !rect || fraction >= 1}
            variant="outline"
            style={{ flex: 1 }}
            onPress={() => setFraction((v) => clamp(v + 0.1, 0.1, 1))}
          />
        </HStack>
        <HStack gap={4} justify="space-between">
          <Button
            label="←"
            accessibilityLabel="Move crop left"
            disabled={busy}
            variant="ghost"
            style={{ flex: 1 }}
            onPress={() => adjust(-0.05, 0)}
          />
          <Button
            label="→"
            accessibilityLabel="Move crop right"
            disabled={busy}
            variant="ghost"
            style={{ flex: 1 }}
            onPress={() => adjust(0.05, 0)}
          />
          <Button
            label="↑"
            accessibilityLabel="Move crop up"
            disabled={busy}
            variant="ghost"
            style={{ flex: 1 }}
            onPress={() => adjust(0, -0.05)}
          />
          <Button
            label="↓"
            accessibilityLabel="Move crop down"
            disabled={busy}
            variant="ghost"
            style={{ flex: 1 }}
            onPress={() => adjust(0, 0.05)}
          />
        </HStack>
        <HStack style={{ flexWrap: "wrap" }}>
          <Button
            label="Reset crop"
            disabled={busy}
            variant="outline"
            onPress={() => {
              setFraction(0.8);
              setCenter({ x: 0.5, y: 0.5 });
            }}
          />
          {onCancel && (
            <Button
              label="Cancel"
              variant="ghost"
              onPress={onCancel}
              disabled={busy}
            />
          )}
          <Button
            label={locale === "hi-IN" ? "चित्र काटें" : "Crop image"}
            disabled={!rect}
            loading={busy}
            onPress={() => void save()}
          />
        </HStack>
      </Stack>
    </Surface>
  );
}
export type VideoPreviewProps = {
  source: VideoSource;
  title?: string;
  height?: number;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  nativeControls?: boolean;
  contentFit?: "contain" | "cover" | "fill";
  /** Supplies a localized playback state to consumers. */
  onPlayingChange?: (playing: boolean) => void;
  onError?: (message: string) => void;
};
export function VideoPreview({
  source,
  title = "Video preview",
  height = 220,
  autoPlay = false,
  loop = false,
  muted = false,
  nativeControls = true,
  contentFit = "contain",
  onPlayingChange,
  onError,
}: VideoPreviewProps) {
  const { palette, locale } = useTheme();
  const player = useVideoPlayer(source, (p) => {
    p.loop = loop;
    p.muted = muted;
    if (autoPlay && source != null) p.play();
  });
  const [playing, setPlaying] = React.useState(player.playing),
    [status, setStatus] = React.useState(player.status),
    [error, setError] = React.useState("");
  React.useEffect(() => {
    player.loop = loop;
    player.muted = muted;
  }, [player, loop, muted]);
  React.useEffect(() => {
    setPlaying(player.playing);
    setStatus(player.status);
    const a = player.addListener("playingChange", (e) => {
      setPlaying(e.isPlaying);
      onPlayingChange?.(e.isPlaying);
    });
    const b = player.addListener("statusChange", (e) => {
      setStatus(e.status);
      if (e.status === "error") {
        const msg = e.error?.message ?? "Unable to play video";
        setError(msg);
        onError?.(msg);
      } else setError("");
    });
    return () => {
      a.remove();
      b.remove();
    };
  }, [player, onError, onPlayingChange]);
  React.useEffect(() => {
    if (autoPlay && source != null) player.play();
  }, [player, autoPlay, source]);
  return (
    <Surface>
      <Stack>
        <Label>{title}</Label>
        <Box
          style={{
            height: Number.isFinite(height) ? Math.max(80, height) : 220,
            borderRadius: primitive.radius.md,
            overflow: "hidden",
            backgroundColor: palette.muted,
          }}
        >
          {source != null ? (
            <VideoView
              player={player}
              nativeControls={nativeControls}
              contentFit={contentFit}
              style={{ width: "100%", height: "100%" }}
              accessibilityLabel={title}
            />
          ) : (
            <Box flex={1} justify="center" align="center">
              <Caption>
                {locale === "hi-IN" ? "वीडियो उपलब्ध नहीं" : "No video selected"}
              </Caption>
            </Box>
          )}
        </Box>
        {!!error && <Text tone="error">{error}</Text>}
        <MotionEntrance transitionKey={status + String(playing)}>
          <Caption accessibilityLiveRegion="polite">
            {source == null
              ? "No source"
              : status === "loading"
                ? "Loading video…"
                : status === "error"
                  ? "Playback unavailable"
                  : playing
                    ? "Playing"
                    : "Paused"}
          </Caption>
        </MotionEntrance>
        <HStack wrap="wrap">
          <Button
            label={playing ? "Pause" : "Play"}
            disabled={
              source == null || status === "error" || status === "loading"
            }
            onPress={() => (playing ? player.pause() : player.play())}
          />
          <Button
            label="Restart"
            disabled={
              source == null || status === "error" || status === "loading"
            }
            variant="outline"
            onPress={() => {
              player.currentTime = 0;
              player.play();
            }}
          />
        </HStack>
      </Stack>
    </Surface>
  );
}
