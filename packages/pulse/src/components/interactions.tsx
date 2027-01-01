import {
  MotionPressable as Pressable,
  MotionEntrance,
  motionEasing,
} from "../motion";
import React from "react";
import { Animated, PanResponder, View, Platform } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { useTheme, useReducedMotion } from "../theme";
import { Box, Surface, HStack, Stack, Label } from "./foundations";
import { Button, IconButton, HoldToConfirmButton } from "./actions";
import { Icon } from "./icons";
import { BottomSheet } from "./overlays";
export function PressableSurface({
  children,
  onPress,
  label,
  disabled = false,
}: React.PropsWithChildren<{
  onPress: () => void;
  label: string;
  disabled?: boolean;
}>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
      })}
    >
      <Surface>{children}</Surface>
    </Pressable>
  );
}
export function LongPressAction({
  label,
  onLongPress,
  children,
}: React.PropsWithChildren<{ label: string; onLongPress: () => void }>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityActions={[{ name: "activate", label }]}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === "activate") onLongPress();
      }}
      onLongPress={onLongPress}
      style={{ minHeight: 48 }}
    >
      {children}
    </Pressable>
  );
}
export function SwipeableRow({
  children,
  actionLabel,
  onAction,
}: React.PropsWithChildren<{ actionLabel: string; onAction: () => void }>) {
  const { palette } = useTheme();
  const reduced = useReducedMotion();
  const [x] = React.useState(() => new Animated.Value(0));
  const [revealed, setRevealed] = React.useState(false);
  const ref = React.useRef(false);
  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 15 && Math.abs(g.dx) > Math.abs(g.dy) * 1.2,
        onPanResponderMove: (_, g) =>
          x.setValue(
            Math.min(0, Math.max(-120, (ref.current ? -108 : 0) + g.dx)),
          ),
        onPanResponderRelease: (_, g) => {
          const v = g.dx < -40 ? true : g.dx > 40 ? false : ref.current;
          ref.current = v;
          setRevealed(v);
          Animated.timing(x, {
            toValue: v ? -108 : 0,
            duration: reduced ? 0 : primitive.motion.normal,
            easing: motionEasing,
            useNativeDriver: Platform.OS !== "web",
          }).start();
        },
        onPanResponderTerminate: () =>
          Animated.timing(x, {
            toValue: ref.current ? -108 : 0,
            duration: reduced ? 0 : primitive.motion.normal,
            easing: motionEasing,
            useNativeDriver: Platform.OS !== "web",
          }).start(),
      }),
    [x, reduced],
  );
  return (
    <Box
      style={{
        overflow: "hidden",
        borderRadius: 16,
        backgroundColor: palette.surface,
      }}
    >
      <Box
        style={{
          position: "absolute",
          right: 4,
          top: 0,
          bottom: 0,
          justifyContent: "center",
        }}
      >
        <HoldToConfirmButton
          label={actionLabel}
          destructive
          disabled={!revealed}
          onPress={() => {
            ref.current = false;
            setRevealed(false);
            x.setValue(0);
            onAction();
          }}
        />
      </Box>
      <Animated.View
        {...responder.panHandlers}
        style={{
          transform: [{ translateX: x }],
          backgroundColor: palette.surface,
        }}
        accessible
        accessibilityActions={[
          { name: "activate", label: "Show " + actionLabel },
        ]}
        onAccessibilityAction={(e) => {
          if (e.nativeEvent.actionName === "activate") {
            ref.current = true;
            setRevealed(true);
            x.setValue(-108);
          }
        }}
      >
        {children}
      </Animated.View>
      <Button
        label={revealed ? "Hide action" : "Show " + actionLabel}
        variant="ghost"
        onPress={() => {
          const v = !ref.current;
          ref.current = v;
          setRevealed(v);
          Animated.timing(x, {
            toValue: v ? -108 : 0,
            duration: reduced ? 0 : primitive.motion.normal,
            easing: motionEasing,
            useNativeDriver: Platform.OS !== "web",
          }).start();
        }}
      />
    </Box>
  );
}
export const SwipeableCard = SwipeableRow;
export const SwipeableListItem = SwipeableRow;
export const SwipeAction = SwipeableRow;
export function SwipeToConfirm({
  label = "Swipe to confirm",
  onConfirm,
}: {
  label?: string;
  onConfirm: () => void;
}) {
  const { palette } = useTheme();
  const [width, setWidth] = React.useState(0);
  const reduced = useReducedMotion();
  const [x] = React.useState(() => new Animated.Value(0));
  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          width > 56 && Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) =>
          x.setValue(Math.max(0, Math.min(width - 56, g.dx))),
        onPanResponderRelease: (_, g) => {
          if (width > 56 && g.dx >= (width - 56) * 0.7) onConfirm();
          Animated.timing(x, {
            toValue: 0,
            duration: reduced ? 0 : primitive.motion.fast,
            easing: motionEasing,
            useNativeDriver: Platform.OS !== "web",
          }).start();
        },
        onPanResponderTerminate: () => x.setValue(0),
      }),
    [x, width, onConfirm, reduced],
  );
  return (
    <Stack>
      <Box
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={{
          height: 56,
          backgroundColor: palette.muted,
          borderRadius: 28,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Label>{label}</Label>
        <Animated.View
          {...responder.panHandlers}
          style={{
            position: "absolute",
            left: 4,
            height: 48,
            width: 48,
            borderRadius: 24,
            backgroundColor: palette.primary,
            justifyContent: "center",
            alignItems: "center",
            transform: [{ translateX: x }],
          }}
        >
          <Icon name="arrow-right" color={palette.onPrimary} />
        </Animated.View>
      </Box>
      <Button
        label="Confirm without swipe"
        variant="outline"
        onPress={onConfirm}
      />
    </Stack>
  );
}
export function ReorderableList<T extends { id: string }>({
  items,
  onChange,
  renderItem,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  renderItem: (item: T) => React.ReactNode;
}) {
  const move = (i: number, n: number) => {
    const next = [...items];
    const [item] = next.splice(i, 1);
    if (item) {
      next.splice(i + n, 0, item);
      onChange(next);
    }
  };
  return (
    <Stack>
      {items.map((item, i) => (
        <Surface key={item.id} padding={8}>
          <HStack>
            <Box style={{ flex: 1, minWidth: 0 }}>{renderItem(item)}</Box>
            <IconButton
              label="Move up"
              icon={<Icon name="arrow-up" size={20} />}
              disabled={i === 0}
              onPress={() => move(i, -1)}
            />
            <IconButton
              label="Move down"
              icon={<Icon name="arrow-down" size={20} />}
              disabled={i === items.length - 1}
              onPress={() => move(i, 1)}
            />
          </HStack>
        </Surface>
      ))}
    </Stack>
  );
}
export function GestureSurface({
  children,
  onSwipeLeft,
  onSwipeRight,
}: React.PropsWithChildren<{
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}>) {
  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
        onPanResponderRelease: (_, g) => {
          if (g.dx < -60) onSwipeLeft?.();
          if (g.dx > 60) onSwipeRight?.();
        },
      }),
    [onSwipeLeft, onSwipeRight],
  );
  return (
    <Stack>
      <View {...responder.panHandlers}>{children}</View>
      <HStack>
        {onSwipeLeft && (
          <Button label="Previous" onPress={onSwipeLeft} variant="outline" />
        )}
        {onSwipeRight && (
          <Button label="Next" onPress={onSwipeRight} variant="outline" />
        )}
      </HStack>
    </Stack>
  );
}
export function ScreenTransition({
  children,
  transitionKey,
}: React.PropsWithChildren<{ transitionKey?: string | number }>) {
  return (
    <MotionEntrance transitionKey={transitionKey} style={{ flex: 1 }}>
      {children}
    </MotionEntrance>
  );
}
export function NavigationDrawer({
  open,
  onClose,
  title,
  items,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  items: { id: string; label: string }[];
  onSelect: (id: string) => void;
}) {
  return (
    <BottomSheet title={title} open={open} onClose={onClose}>
      <Stack>
        {items.map((i) => (
          <Button
            key={i.id}
            label={i.label}
            variant="ghost"
            contentAlign="start"
            onPress={() => {
              onSelect(i.id);
              onClose();
            }}
          />
        ))}
      </Stack>
    </BottomSheet>
  );
}
