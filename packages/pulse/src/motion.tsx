import React from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable as NativePressable,
  StyleSheet,
  View,
  type PressableProps,
  type ViewStyle,
  type StyleProp,
} from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import { useReducedMotion, useTheme } from "./theme";

function motionDuration(value: number | undefined, fallback: number) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(1000, Math.max(0, value))
    : fallback;
}
export const motionEasing = Easing.bezier(0.2, 0, 0, 1);
export const motionPulseDuration = 800;
const nativeDriver = Platform.OS !== "web";
const AnimatedPressable = Animated.createAnimatedComponent(NativePressable);
function ease(
  value: Animated.Value,
  toValue: number,
  duration: number,
  native = nativeDriver,
) {
  value.stopAnimation();
  return Animated.timing(value, {
    toValue,
    duration,
    easing: motionEasing,
    useNativeDriver: native,
  });
}
const itemRoles = new Set(["tab", "option", "row", "gridcell", "treeitem"]);
/** Shared, interruption-safe press treatment. No scale bounce or layout shift. */
export type MotionPressableProps = PressableProps & {
  /** Automatic dimming; caller pressed styles still apply without automatic feedback. */
  feedback?: "subtle" | "none";
  /** Relative opacity while pressed (0–1). */
  pressOpacity?: number;
};
export const MotionPressable = React.forwardRef<
  React.ElementRef<typeof NativePressable>,
  MotionPressableProps
>(function MotionPressable(
  {
    style,
    disabled,
    onPressIn,
    onPressOut,
    onFocus,
    onBlur,
    onHoverIn,
    onHoverOut,
    feedback = "subtle",
    pressOpacity = 0.9,
    ...props
  },
  ref,
) {
  const reduced = useReducedMotion();
  const [pressed, setPressed] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const { semantic } = useTheme();
  const idleStyle = StyleSheet.flatten(
    typeof style === "function" ? style({ pressed: false }) : style,
  );
  const pressedStyle = StyleSheet.flatten(
    typeof style === "function" ? style({ pressed: true }) : style,
  );
  const idleOpacity =
    typeof idleStyle?.opacity === "number" ? idleStyle.opacity : 1;
  const ratio = Number.isFinite(pressOpacity)
    ? Math.max(0, Math.min(1, pressOpacity))
    : 0.9;
  const feedbackOpacity = disabled
    ? idleOpacity
    : feedback === "none"
      ? typeof pressedStyle?.opacity === "number"
        ? pressedStyle.opacity
        : idleOpacity
      : Math.min(
          typeof pressedStyle?.opacity === "number"
            ? pressedStyle.opacity
            : idleOpacity,
          idleOpacity * ratio,
        );
  const opacity = React.useRef(new Animated.Value(idleOpacity)).current;
  React.useEffect(() => {
    if (disabled) setPressed(false);
  }, [disabled]);
  React.useEffect(() => {
    const next =
      pressed && !disabled
        ? feedbackOpacity
        : hovered && !disabled && feedback === "subtle"
          ? idleOpacity * 0.94
          : idleOpacity;
    if (reduced) {
      opacity.stopAnimation();
      opacity.setValue(next);
      return;
    }
    const animation = ease(
      opacity,
      next,
      pressed ? primitive.motion.fast : primitive.motion.normal,
    );
    animation.start();
    return () => animation.stop();
  }, [
    pressed,
    hovered,
    feedback,
    disabled,
    idleOpacity,
    feedbackOpacity,
    reduced,
    opacity,
  ]);
  return (
    <AnimatedPressable
      {...props}
      {...(Platform.OS === "web"
        ? {
            "aria-expanded":
              props["aria-expanded"] ?? props.accessibilityState?.expanded,
            "aria-checked":
              props["aria-checked"] ?? props.accessibilityState?.checked,
            // aria-selected is only valid on item roles; buttons use aria-pressed.
            "aria-selected":
              props["aria-selected"] ??
              (itemRoles.has(String(props.accessibilityRole))
                ? props.accessibilityState?.selected
                : undefined),
            "aria-pressed":
              props.accessibilityRole === "button"
                ? props.accessibilityState?.selected
                : undefined,
            "aria-busy": props["aria-busy"] ?? props.accessibilityState?.busy,
            "aria-disabled":
              props["aria-disabled"] ??
              props.accessibilityState?.disabled ??
              !!disabled,
          }
        : {})}
      ref={ref}
      disabled={disabled}
      onPressIn={(e) => {
        setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        onPressOut?.(e);
      }}
      onHoverIn={(event) => {
        setHovered(true);
        onHoverIn?.(event);
      }}
      onHoverOut={(event) => {
        setHovered(false);
        onHoverOut?.(event);
      }}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      style={[
        pressed && !disabled ? pressedStyle : idleStyle,
        { opacity },
        Platform.OS === "web" && focused && !disabled
          ? {
              outlineColor: semantic.focus,
              outlineWidth: 2,
              outlineStyle: "solid",
              outlineOffset: 2,
            }
          : undefined,
      ]}
    />
  );
});

/** Height + opacity only, preserving the measured content's natural layout. */
export function MotionCollapse({
  open,
  children,
  style,
  duration = primitive.motion.normal,
  keepMounted = false,
}: React.PropsWithChildren<{
  open: boolean;
  style?: StyleProp<ViewStyle>;
  duration?: number;
  keepMounted?: boolean;
}>) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = React.useState(open);
  const [height, setHeight] = React.useState(0);
  const measuredHeight = React.useRef(new Animated.Value(0)).current;
  const opacity = React.useRef(new Animated.Value(open ? 1 : 0)).current;
  const first = React.useRef(open);
  const measured = React.useRef(false);
  const ms = motionDuration(duration, primitive.motion.normal);
  React.useEffect(() => {
    if (open) setMounted(true);
    if (reduced || ms === 0) {
      measuredHeight.stopAnimation();
      opacity.stopAnimation();
      measuredHeight.setValue(open ? height : 0);
      opacity.setValue(open ? 1 : 0);
      if (!open) setMounted(false);
      first.current = false;
      return;
    }
    if (open && !measured.current) return;
    if (open && first.current) {
      first.current = false;
      measuredHeight.setValue(height);
      return;
    }
    first.current = false;
    const animation = Animated.parallel([
      ease(measuredHeight, open ? height : 0, ms, false),
      ease(opacity, open ? 1 : 0, ms, false),
    ]);
    animation.start(({ finished }) => {
      if (finished && !open) setMounted(false);
    });
    return () => animation.stop();
  }, [open, height, reduced, ms, keepMounted, measuredHeight, opacity]);
  if (!mounted && !open && !keepMounted) return null;
  return (
    <Animated.View
      pointerEvents={open ? "auto" : "none"}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? "auto" : "no-hide-descendants"}
      aria-hidden={!open}
      style={[
        {
          display: !open && !mounted ? "none" : undefined,
          overflow: "hidden",
          height: reduced || ms === 0 ? (open ? undefined : 0) : measuredHeight,
          opacity: reduced || ms === 0 ? (open ? 1 : 0) : opacity,
        },
        style,
      ]}
    >
      <View
        onLayout={(e) => {
          measured.current = true;
          setHeight(Math.max(0, e.nativeEvent.layout.height));
        }}
        style={{
          width: "100%",
          ...(reduced || ms === 0
            ? {}
            : { position: "absolute", top: 0, left: 0 }),
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}
/** Subtle entrance on key changes. Content remains visible instantly when reduced motion is requested. */
export function MotionEntrance({
  children,
  transitionKey,
  style,
  duration = primitive.motion.normal,
  animateOnMount = true,
}: React.PropsWithChildren<{
  transitionKey?: string | number;
  style?: StyleProp<ViewStyle>;
  duration?: number;
  animateOnMount?: boolean;
}>) {
  const reduced = useReducedMotion();
  const suppliedOpacity = StyleSheet.flatten(style)?.opacity;
  const target =
    typeof suppliedOpacity === "number" && Number.isFinite(suppliedOpacity)
      ? suppliedOpacity
      : 1;
  const ms = motionDuration(duration, primitive.motion.normal);
  const opacity = React.useRef(
    new Animated.Value(reduced || !animateOnMount || ms === 0 ? target : 0),
  ).current;
  const last = React.useRef(transitionKey);
  const initial = React.useRef(true);
  React.useEffect(() => {
    const changed = last.current !== transitionKey;
    last.current = transitionKey;
    const shouldAnimate = changed || (initial.current && animateOnMount);
    initial.current = false;
    if (reduced || ms === 0 || !shouldAnimate) {
      opacity.stopAnimation();
      opacity.setValue(target);
      return;
    }
    opacity.setValue(0);
    const anim = ease(opacity, target, ms);
    anim.start();
    return () => anim.stop();
  }, [transitionKey, reduced, opacity, target, ms, animateOnMount]);
  return <Animated.View style={[style, { opacity }]}>{children}</Animated.View>;
}

/** Scales and fades from the trigger edge; closing reverses the same transition. */
export function MotionMenu({
  open,
  origin = "top",
  children,
  style,
}: React.PropsWithChildren<{
  open: boolean;
  origin?: "top" | "bottom";
  style?: StyleProp<ViewStyle>;
}>) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = React.useState(open);
  const progress = React.useRef(new Animated.Value(open ? 1 : 0)).current;
  React.useEffect(() => {
    if (open) setMounted(true);
    if (reduced) {
      progress.stopAnimation();
      progress.setValue(open ? 1 : 0);
      if (!open) setMounted(false);
      return;
    }
    const animation = ease(progress, open ? 1 : 0, primitive.motion.fast);
    animation.start(({ finished }) => {
      if (finished && !open) setMounted(false);
    });
    return () => animation.stop();
  }, [open, reduced, progress]);
  if (!mounted && !open) return null;
  return (
    <Animated.View
      pointerEvents={open ? "auto" : "none"}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? "auto" : "no-hide-descendants"}
      style={[
        {
          opacity: progress,
          transform: [
            {
              scale: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0.92, 1],
              }),
            },
          ],
          transformOrigin: origin === "top" ? "top center" : "bottom center",
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Interruptible token-timed value; initial state is never animated. */
export function useMotionNumber(
  target: number,
  duration: number = primitive.motion.normal,
  native = nativeDriver,
) {
  const reduced = useReducedMotion();
  const value = React.useRef(new Animated.Value(target)).current;
  React.useEffect(() => {
    if (reduced || duration === 0) {
      value.stopAnimation();
      value.setValue(target);
      return;
    }
    const animation = ease(
      value,
      target,
      motionDuration(duration, primitive.motion.normal),
      native,
    );
    animation.start();
    return () => animation.stop();
  }, [target, duration, reduced, native, value]);
  return value;
}

/** Selection highlight moves between measured tab bounds, including variable-width tabs. */
export function useGlidingIndicator(selected: string) {
  const [layouts, setLayouts] = React.useState<
    Record<string, { x: number; width: number; height: number }>
  >({});
  const layout = layouts[selected];
  const x = useMotionNumber(layout?.x ?? 0, primitive.motion.normal, false);
  const width = useMotionNumber(
    layout?.width ?? 0,
    primitive.motion.normal,
    false,
  );
  const visible = useMotionNumber(layout ? 1 : 0, primitive.motion.fast, false);
  const initialized = React.useRef(false);
  React.useLayoutEffect(() => {
    if (layout && !initialized.current) {
      initialized.current = true;
      x.setValue(layout.x);
      width.setValue(layout.width);
      visible.setValue(1);
    }
  }, [layout, x, width, visible]);
  const measure = React.useCallback(
    (key: string, next: { x: number; width: number; height: number }) =>
      setLayouts((old) => {
        const last = old[key];
        return last?.x === next.x &&
          last?.width === next.width &&
          last?.height === next.height
          ? old
          : {
              ...old,
              [key]: { x: next.x, width: next.width, height: next.height },
            };
      }),
    [],
  );
  return {
    measure,
    ready: !!layout,
    style: { left: x, width, opacity: visible },
  };
}

/** A restrained squash/settle pulse triggered by a committed state change. */
export function useStateSquash(selected: boolean) {
  const reduced = useReducedMotion();
  const value = React.useRef(new Animated.Value(1)).current;
  const previous = React.useRef(selected);
  React.useEffect(() => {
    if (reduced) {
      value.stopAnimation();
      value.setValue(1);
      previous.current = selected;
      return;
    }
    if (previous.current === selected) return;
    previous.current = selected;
    const animation = Animated.sequence([
      ease(value, 0.88, primitive.motion.fast),
      Animated.timing(value, {
        toValue: 1,
        duration: primitive.motion.normal,
        easing: motionEasing,
        useNativeDriver: nativeDriver,
      }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [selected, reduced, value]);
  return value;
}
