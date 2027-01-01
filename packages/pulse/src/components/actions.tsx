import {
  MotionPressable as Pressable,
  useStateSquash,
  motionEasing,
  MotionEntrance,
} from "../motion";
import React from "react";
import { Animated, Easing, Share } from "react-native";
import * as Clipboard from "expo-clipboard";
import { primitive, onColor } from "@orrb/pulse-designkit";
import { useTheme, useHaptics, useReducedMotion } from "../theme";
import { Text, HStack } from "./foundations";
import { Icon } from "./icons";
import { Button, type ButtonProps, type ButtonVariant } from "./atoms/Button";
import { IconButton, type IconButtonProps } from "./atoms/IconButton";
export { Button, type ButtonProps, type ButtonVariant } from "./atoms/Button";
export { IconButton, type IconButtonProps } from "./atoms/IconButton";
export function GradientButton(props: ButtonProps) {
  return <Button {...props} variant="gradient" />;
}
export function FloatingActionButton(props: IconButtonProps) {
  return <IconButton {...props} variant="primary" />;
}
export function ExtendedFloatingActionButton(props: ButtonProps) {
  return <Button {...props} size="lg" />;
}
export function LoadingButton({
  loading = true,
  loadingLabel = "Working…",
  label,
  children,
  ...props
}: ButtonProps & { loadingLabel?: string }) {
  return (
    <Button
      {...props}
      label={loading ? loadingLabel : label}
      children={loading ? loadingLabel : children}
      accessibilityLabel={[
        label ?? (typeof children === "string" ? children : undefined),
        loading ? loadingLabel : undefined,
      ]
        .filter(Boolean)
        .join(", ")}
      loading={loading}
    />
  );
}
export function ToggleButton({
  selected,
  ...props
}: ButtonProps & { selected: boolean }) {
  const squash = useStateSquash(selected);
  return (
    <Animated.View style={{ transform: [{ scaleY: squash }] }}>
      <Button
        {...props}
        accessibilityState={{ selected }}
        variant={selected ? "primary" : "outline"}
      />
    </Animated.View>
  );
}
export function ButtonGroup({ children }: React.PropsWithChildren) {
  return <HStack style={{ flexWrap: "wrap" }}>{children}</HStack>;
}
export function ToggleButtonGroup({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <ButtonGroup>
      {options.map((o) => (
        <ToggleButton
          key={o.value}
          selected={value === o.value}
          label={o.label}
          onPress={() => onChange(o.value)}
        />
      ))}
    </ButtonGroup>
  );
}
export function ActionButton({
  variant = "secondary",
  haptic = true,
  ...props
}: ButtonProps) {
  return <Button {...props} variant={variant} haptic={haptic} />;
}
export type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  errorLabel?: string;
  /** Time to retain success/error feedback; zero retains until the next copy. */
  feedbackMs?: number;
  disabled?: boolean;
  variant?: ButtonVariant;
  onCopied?: () => void;
  onError?: (e: unknown) => void;
  testID?: string;
};
export function CopyButton({
  value,
  label,
  copiedLabel,
  errorLabel,
  feedbackMs = 1800,
  disabled = false,
  variant = "outline",
  onCopied,
  onError,
  testID,
}: CopyButtonProps) {
  const { locale, palette } = useTheme();
  const hi = locale === "hi-IN";
  const [state, setState] = React.useState<
    "idle" | "copying" | "copied" | "error"
  >("idle");
  const busy = React.useRef(false);
  const generation = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  React.useEffect(() => {
    generation.current++;
    busy.current = false;
    setState("idle");
    return () => {
      generation.current++;
      clearTimeout(timer.current);
    };
  }, [value]);
  const copy = async () => {
    if (busy.current || disabled || !value) return;
    busy.current = true;
    clearTimeout(timer.current);
    const active = ++generation.current;
    setState("copying");
    let error: unknown;
    let ok = false;
    try {
      ok = await Clipboard.setStringAsync(value);
      if (!ok) error = new Error("Clipboard unavailable");
    } catch (e) {
      error = e;
    }
    if (active !== generation.current) return;
    busy.current = false;
    setState(ok ? "copied" : "error");
    const ms = Number.isFinite(feedbackMs)
      ? Math.max(0, Math.min(10000, feedbackMs))
      : 1800;
    if (ms)
      timer.current = setTimeout(() => {
        if (active === generation.current) setState("idle");
      }, ms);
    if (ok) onCopied?.();
    else onError?.(error);
  };
  const normal = label ?? (hi ? "कॉपी करें" : "Copy");
  const text =
    state === "copied"
      ? (copiedLabel ?? (hi ? "कॉपी हो गया" : "Copied"))
      : state === "error"
        ? (errorLabel ?? (hi ? "फिर कोशिश करें" : "Try again"))
        : normal;
  return (
    <Button
      testID={testID}
      label={text}
      accessibilityLabel={text}
      accessibilityLiveRegion="polite"
      variant={variant}
      disabled={disabled || !value}
      loading={state === "copying"}
      style={{ minWidth: 112 }}
      startIcon={
        <MotionEntrance
          transitionKey={state === "copied" ? "check" : "copy"}
          animateOnMount={false}
          duration={primitive.motion.fast}
        >
          <Icon
            name={state === "copied" ? "check" : "copy"}
            size={18}
            color={
              variant === "destructive"
                ? onColor(palette.error)
                : ["primary", "contained", "gradient"].includes(variant)
                  ? palette.onPrimary
                  : palette.text
            }
          />
        </MotionEntrance>
      }
      onPress={() => {
        void copy();
      }}
    />
  );
}
export function ShareButton({
  message,
  label = "Share",
  onError,
}: {
  message: string;
  label?: string;
  onError?: (e: unknown) => void;
}) {
  return (
    <Button
      label={label}
      variant="outline"
      startIcon={<Icon name="share" size={18} />}
      onPress={() => {
        void Share.share({ message }).catch(onError ?? (() => {}));
      }}
    />
  );
}
export function BackButton({
  onPress,
  label = "Back",
}: {
  onPress: () => void;
  label?: string;
}) {
  return (
    <IconButton
      label={label}
      icon={<Icon name="arrow-left" size={24} mirror="auto" />}
      onPress={onPress}
    />
  );
}
export function CloseButton({
  onPress,
  label = "Close",
}: {
  onPress: () => void;
  label?: string;
}) {
  return (
    <IconButton
      label={label}
      icon={<Icon name="x" size={20} />}
      variant="secondary"
      style={{ borderRadius: primitive.radius.pill }}
      onPress={onPress}
    />
  );
}
export type HoldToConfirmButtonProps = Pick<
  ButtonProps,
  "label" | "onPress" | "disabled" | "haptic" | "testID" | "style"
> & {
  holdMs?: number;
  destructive?: boolean;
  holdingLabel?: string;
  accessibilityHint?: string;
  onHoldChange?: (holding: boolean) => void;
};
export function HoldToConfirmButton({
  label: suppliedLabel,
  onPress,
  disabled,
  holdMs = 750,
  destructive = false,
  holdingLabel,
  accessibilityHint,
  onHoldChange,
  haptic = false,
  testID,
  style,
}: HoldToConfirmButtonProps) {
  const { palette, locale } = useTheme();
  const hi = locale === "hi-IN";
  const label =
    suppliedLabel ?? (hi ? "पुष्टि के लिए दबाए रखें" : "Hold to confirm");
  const tap = useHaptics(haptic);
  const holdCallback = React.useRef(onHoldChange);
  holdCallback.current = onHoldChange;
  const reduced = useReducedMotion();
  const duration = Number.isFinite(holdMs)
    ? Math.max(400, Math.min(10000, holdMs))
    : 750;
  const progress = React.useRef(new Animated.Value(0)).current;
  const completed = React.useRef(false);
  const [holding, setHolding] = React.useState(false);
  const holdingRef = React.useRef(false);
  const updateHolding = React.useCallback((next: boolean) => {
    if (holdingRef.current !== next) {
      holdingRef.current = next;
      setHolding(next);
      holdCallback.current?.(next);
    }
  }, []);
  const reset = React.useCallback(() => {
    progress.stopAnimation();
    updateHolding(false);
    if (reduced) progress.setValue(0);
    else
      Animated.timing(progress, {
        toValue: 0,
        duration: primitive.motion.fast,
        easing: motionEasing,
        useNativeDriver: false,
      }).start();
  }, [progress, reduced, updateHolding]);
  React.useEffect(() => {
    if (disabled) reset();
    return () => progress.stopAnimation();
  }, [disabled, reset, progress]);
  const confirm = () => {
    if (!disabled && !completed.current) {
      completed.current = true;
      progress.stopAnimation();
      progress.setValue(1);
      tap();
      onPress?.();
    }
  };
  const background = destructive ? palette.error : palette.primary;
  const color = destructive ? onColor(background) : palette.onPrimary;
  return (
    <Pressable
      testID={testID}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled, busy: holding }}
      accessibilityHint={
        accessibilityHint ??
        (hi
          ? "पुष्टि के लिए दबाए रखें।"
          : "Hold to confirm. Screen reader users can activate the Confirm action.")
      }
      accessibilityActions={[{ name: "activate", label: "Confirm" }]}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === "activate") {
          completed.current = false;
          confirm();
        }
      }}
      disabled={disabled}
      delayLongPress={duration}
      onPressIn={() => {
        completed.current = false;
        updateHolding(true);
        progress.stopAnimation();
        progress.setValue(0);
        if (!reduced)
          Animated.timing(progress, {
            toValue: 1,
            duration,
            easing: Easing.linear,
            useNativeDriver: false,
          }).start();
      }}
      onPressOut={reset}
      onLongPress={confirm}
      onPress={(e) => {
        // Keyboard activation on web is an accessible alternative to a pointer hold.
        if (
          (e.nativeEvent as { detail?: number }).detail === 0 &&
          !completed.current
        ) {
          confirm();
        }
      }}
      style={[
        {
          padding: 16,
          minHeight: 48,
          backgroundColor: background,
          borderRadius: 12,
          overflow: "hidden",
          opacity: disabled ? 0.5 : 1,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: progress.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", "100%"],
          }),
          backgroundColor: color,
          opacity: 0.2,
        }}
      />
      <Text color={color} weight="600">
        {holding && (reduced || holdingLabel)
          ? (holdingLabel ?? (hi ? "दबाए रखें…" : "Holding…"))
          : /^hold\b/i.test(label)
            ? label
            : hi
              ? label
              : "Hold to " + label}
      </Text>
    </Pressable>
  );
}
