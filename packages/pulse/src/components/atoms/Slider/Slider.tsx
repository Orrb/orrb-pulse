import React from "react";
import {
  I18nManager,
  Platform,
  View,
  type GestureResponderEvent,
} from "react-native";
import { clamp, mixColor, primitive, shadows } from "@orrb/pulse-designkit";
import { useTheme } from "../../../theme";
import { Box, HStack, Label, Stack, Text } from "../../foundations";
import { Counter } from "../Counter";
import type { RangeSliderProps, SliderProps } from "./Slider.types";
const THUMB = 26;
function scaleOf(min: number, max: number, step: number) {
  const lo = Number.isFinite(min) ? min : 0;
  const hi = Number.isFinite(max) ? Math.max(lo, max) : lo;
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  const decimals = Math.min(
    10,
    Math.max(
      ...[increment, lo].map((n) => (String(n).split(".")[1] ?? "").length),
    ),
  );
  return {
    lo,
    hi,
    increment,
    clamp: (v: number) => clamp(Number.isFinite(v) ? v : lo, lo, hi),
    fraction: (v: number) => (hi > lo ? clamp((v - lo) / (hi - lo), 0, 1) : 0),
    snap: (fraction: number) =>
      clamp(
        Number(
          (
            lo +
            Math.round((clamp(fraction, 0, 1) * (hi - lo)) / increment) *
              increment
          ).toFixed(decimals),
        ),
        lo,
        hi,
      ),
    move: (v: number, steps: number) =>
      clamp(Number((v + steps * increment).toFixed(decimals)), lo, hi),
  };
}
type Scale = ReturnType<typeof scaleOf>;
type ThumbSpec = { label: string; value: number; set: (v: number) => void };
function Track({
  scale,
  thumbs,
  disabled,
  formatValue,
  testID,
}: {
  scale: Scale;
  thumbs: ThumbSpec[];
  disabled: boolean;
  formatValue: (v: number) => string;
  testID?: string;
}) {
  const { palette: p, semantic, appearance } = useTheme();
  const width = React.useRef(1);
  const active = React.useRef(0);
  const [dragging, setDragging] = React.useState<number>();
  const fractionAt = (e: GestureResponderEvent) => {
    const travel = Math.max(1, width.current - THUMB);
    const x = clamp((e.nativeEvent.locationX - THUMB / 2) / travel, 0, 1);
    return I18nManager.isRTL ? 1 - x : x;
  };
  const start = thumbs.length > 1 ? scale.fraction(thumbs[0]!.value) : 0;
  const end = scale.fraction(thumbs[thumbs.length - 1]!.value);
  return (
    <View
      testID={testID}
      onLayout={(e) => {
        width.current = e.nativeEvent.layout.width;
      }}
      onStartShouldSetResponder={() => !disabled}
      onMoveShouldSetResponder={() => !disabled}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        const at = fractionAt(e);
        const distances = thumbs.map((t) =>
          Math.abs(scale.fraction(t.value) - at),
        );
        // Overlapping thumbs: move the one that can travel toward the touch.
        active.current =
          distances.length > 1 && distances[0] === distances[1]
            ? at > end
              ? 1
              : 0
            : distances.indexOf(Math.min(...distances));
        setDragging(active.current);
        thumbs[active.current]?.set(scale.snap(at));
      }}
      onResponderMove={(e) =>
        thumbs[active.current]?.set(scale.snap(fractionAt(e)))
      }
      onResponderRelease={() => setDragging(undefined)}
      onResponderTerminate={() => setDragging(undefined)}
      style={{
        height: primitive.touch.min,
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Box
        pointerEvents="none"
        style={{
          height: 6,
          borderRadius: 3,
          marginHorizontal: THUMB / 2,
          backgroundColor: mixColor(p.surface, p.text, 0.14),
        }}
      >
        <Box
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            start: `${start * 100}%`,
            width: `${Math.max(0, end - start) * 100}%`,
            borderRadius: 3,
            backgroundColor: p.primary,
          }}
        />
        {thumbs.map((thumb, index) => {
          const adjust = (steps: number) => {
            if (!disabled) thumb.set(scale.move(thumb.value, steps));
          };
          const webKeys =
            Platform.OS === "web"
              ? {
                  role: "slider" as const,
                  tabIndex: disabled ? (-1 as const) : (0 as const),
                  "aria-valuemin": scale.lo,
                  "aria-valuemax": scale.hi,
                  "aria-valuenow": thumb.value,
                  "aria-valuetext": formatValue(thumb.value),
                  "aria-disabled": disabled,
                  onKeyDown: (e: {
                    key: string;
                    preventDefault: () => void;
                  }) => {
                    const page = Math.max(
                      1,
                      Math.round((scale.hi - scale.lo) / scale.increment / 10),
                    );
                    const steps = {
                      ArrowRight: 1,
                      ArrowUp: 1,
                      ArrowLeft: -1,
                      ArrowDown: -1,
                      PageUp: page,
                      PageDown: -page,
                      Home: -Infinity,
                      End: Infinity,
                    }[e.key];
                    if (steps === undefined || disabled) return;
                    e.preventDefault();
                    if (Number.isFinite(steps)) adjust(steps);
                    else thumb.set(steps > 0 ? scale.hi : scale.lo);
                  },
                }
              : {};
          return (
            <View
              key={thumb.label}
              accessible
              accessibilityRole="adjustable"
              accessibilityLabel={thumb.label}
              accessibilityValue={{
                min: scale.lo,
                max: scale.hi,
                now: thumb.value,
                text: formatValue(thumb.value),
              }}
              accessibilityState={{ disabled }}
              accessibilityActions={[
                { name: "increment" },
                { name: "decrement" },
              ]}
              onAccessibilityAction={(e) =>
                adjust(e.nativeEvent.actionName === "increment" ? 1 : -1)
              }
              {...webKeys}
              style={{
                position: "absolute",
                top: 3 - THUMB / 2,
                start: `${scale.fraction(thumb.value) * 100}%`,
                marginStart: -THUMB / 2,
                width: THUMB,
                height: THUMB,
                borderRadius: THUMB / 2,
                borderWidth: dragging === index ? 7 : 2,
                borderColor: p.primary,
                backgroundColor: p.surface,
                boxShadow: shadows[appearance],
                outlineColor: semantic.focus,
              }}
            />
          );
        })}
      </Box>
    </View>
  );
}
export function Slider({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Value",
  showValue = true,
  showStepper = false,
  formatValue = String,
  disabled = false,
  testID,
}: SliderProps) {
  const scale = scaleOf(min, max, step);
  const [local, setLocal] = React.useState(defaultValue ?? scale.lo);
  const current = scale.clamp(value ?? local);
  const set = (next: number) => {
    if (disabled || next === current) return;
    if (value === undefined) setLocal(next);
    onChange?.(next);
  };
  return (
    <Stack gap={0}>
      <HStack justify="space-between">
        <Label>{label}</Label>
        {showValue && (
          <Text variant="small" muted tabular>
            {formatValue(current)}
          </Text>
        )}
      </HStack>
      <Track
        scale={scale}
        thumbs={[{ label, value: current, set }]}
        disabled={disabled}
        formatValue={formatValue}
        testID={testID}
      />
      {showStepper && (
        <Counter
          value={current}
          onChange={set}
          min={scale.lo}
          max={scale.hi}
          step={scale.increment}
          disabled={disabled}
          label={label}
        />
      )}
    </Stack>
  );
}
export function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Range",
  showValue = true,
  formatValue = String,
  disabled = false,
  testID,
}: RangeSliderProps) {
  const scale = scaleOf(min, max, step);
  const low = scale.clamp(Math.min(value[0], value[1]));
  const high = scale.clamp(Math.max(value[0], value[1]));
  const set = (next: [number, number]) => {
    if (!disabled && (next[0] !== low || next[1] !== high)) onChange(next);
  };
  return (
    <Stack gap={0}>
      <HStack justify="space-between">
        <Label>{label}</Label>
        {showValue && (
          <Text variant="small" muted tabular>
            {formatValue(low)} – {formatValue(high)}
          </Text>
        )}
      </HStack>
      <Track
        scale={scale}
        thumbs={[
          {
            label: label + " minimum",
            value: low,
            set: (v) => set([Math.min(v, high), high]),
          },
          {
            label: label + " maximum",
            value: high,
            set: (v) => set([low, Math.max(v, low)]),
          },
        ]}
        disabled={disabled}
        formatValue={formatValue}
        testID={testID}
      />
    </Stack>
  );
}
