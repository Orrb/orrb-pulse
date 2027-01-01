import {
  MotionPressable as Pressable,
  MotionCollapse,
  useMotionNumber,
  useGlidingIndicator,
  useStateSquash,
} from "../motion";
import React from "react";
import {
  TextInput as NativeInput,
  Animated,
  View,
  I18nManager,
  Platform,
  ScrollView,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  normalizePIN,
  primitive,
  mixColor,
  shadows,
} from "@orrb/pulse-designkit";
import { useTheme, useControlledState, useHaptics } from "../theme";
import { Icon } from "./icons";
import { LiquidGlyph } from "./liquid-glyph";
import { RadioButton } from "./atoms/Radio";
import { Counter } from "./atoms/Counter";
export { Counter, type CounterProps } from "./atoms/Counter";
export { RadioButton, type RadioButtonProps } from "./atoms/Radio";
export {
  Slider,
  RangeSlider,
  type SliderProps,
  type RangeSliderProps,
} from "./atoms/Slider";
import {
  Box,
  Stack,
  HStack,
  Label,
  Text,
  Caption,
  ErrorText,
  Surface,
} from "./foundations";
import { Button, IconButton } from "./actions";
import { TextInput, type TextInputProps } from "./atoms/TextInput";
export { TextInput, type TextInputProps } from "./atoms/TextInput";
export function TextArea(props: TextInputProps) {
  return (
    <TextInput
      {...props}
      multiline
      textAlignVertical="top"
      style={[{ minHeight: 96 }, props.style]}
    />
  );
}
export function PasswordInput(props: TextInputProps) {
  const [visible, set] = React.useState(false);
  return (
    <TextInput
      {...props}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoComplete="current-password"
      trailing={
        <IconButton
          label={visible ? "Hide password" : "Show password"}
          icon={<Icon name={visible ? "eye-off" : "eye"} size={20} />}
          onPress={() => set((v) => !v)}
        />
      }
    />
  );
}
export function PhoneNumberInput(props: TextInputProps) {
  return (
    <TextInput
      {...props}
      keyboardType="phone-pad"
      autoComplete="tel"
      textContentType="telephoneNumber"
    />
  );
}
export function NumericInput(props: TextInputProps) {
  return <TextInput {...props} keyboardType="decimal-pad" />;
}
export function CurrencyInput({
  symbol = "₹",
  ...props
}: TextInputProps & { symbol?: string }) {
  return <NumericInput {...props} leading={<Label>{symbol}</Label>} />;
}
export type SearchInputProps = TextInputProps & {
  /** Start as a compact search button; input expands on activation. */
  expandable?: boolean;
  clearable?: boolean;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  collapseOnBlur?: boolean;
  onClear?: () => void;
  clearLabel?: string;
};
export function SearchInput({
  expandable = false,
  clearable = true,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  collapseOnBlur = true,
  onClear,
  clearLabel,
  ...props
}: SearchInputProps) {
  const [focused, setFocused] = React.useState(false);
  const [expanded, setExpanded] = useControlledState(
    controlledExpanded,
    !expandable || defaultExpanded,
    onExpandedChange,
  );
  const [text, setText] = useControlledState(
    props.value,
    props.defaultValue ?? "",
    props.onChangeText,
  );
  const input = React.useRef<NativeInput>(null);
  const open = !expandable || expanded || !!text;
  const reveal = useMotionNumber(open ? 1 : 0, primitive.motion.normal, false);
  const clear = useMotionNumber(
    clearable && !!text ? 1 : 0,
    primitive.motion.fast,
    false,
  );
  const focusProgress = useMotionNumber(
    focused ? 1 : 0,
    primitive.motion.fast,
    false,
  );
  const { palette, locale } = useTheme();
  const label =
    props.accessibilityLabel ??
    props.label ??
    (locale === "hi-IN" ? "खोजें" : "Search");
  return (
    <View style={{ width: "100%" }}>
      <Animated.View
        style={{
          width: expandable
            ? reveal.interpolate({
                inputRange: [0, 1],
                outputRange: ["18%", "100%"],
              })
            : "100%",
          minWidth: 48,
          overflow: "hidden",
          borderRadius: 12,
        }}
      >
        {open ? (
          <TextInput
            {...props}
            ref={input}
            value={text}
            defaultValue={undefined}
            returnKeyType={props.returnKeyType ?? "search"}
            autoFocus={props.autoFocus ?? (expandable && expanded)}
            leading={props.leading ?? <Icon name="search" muted size={20} />}
            accessibilityLabel={label}
            onChangeText={setText}
            onFocus={(event) => {
              setFocused(true);
              props.onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              if (expandable && collapseOnBlur && !text) setExpanded(false);
              props.onBlur?.(event);
            }}
            trailing={
              props.trailing ??
              (clearable && text ? (
                <Animated.View
                  style={{
                    width: clear.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 48],
                    }),
                    opacity: clear,
                    overflow: "hidden",
                  }}
                >
                  <IconButton
                    label={
                      clearLabel ??
                      (locale === "hi-IN" ? "खोज साफ़ करें" : "Clear search")
                    }
                    icon={<Icon name="x" size={20} />}
                    variant="ghost"
                    disabled={props.editable === false}
                    onPress={() => {
                      setText("");
                      onClear?.();
                      input.current?.focus();
                    }}
                  />
                </Animated.View>
              ) : undefined)
            }
          />
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ expanded: false }}
            disabled={props.editable === false}
            onPress={() => setExpanded(true)}
            style={{
              minWidth: 48,
              minHeight: 56,
              borderWidth: 1,
              borderColor: palette.border,
              backgroundColor: palette.surface,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="search" size={24} />
          </Pressable>
        )}
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={{
          height: 2,
          backgroundColor: palette.primary,
          borderRadius: 2,
          width: focusProgress.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", "100%"],
          }),
          opacity: focusProgress,
        }}
      />
    </View>
  );
}
export function OTPInput({
  value,
  onChange,
  length = 6,
  label = "Verification code",
  secure = false,
  autoFill = true,
}: {
  value: string;
  onChange: (v: string) => void;
  length?: number;
  label?: string;
  secure?: boolean;
  autoFill?: boolean;
}) {
  const { palette, semantic } = useTheme();
  const [focused, setFocused] = React.useState(false);
  const count = Number.isFinite(length)
    ? Math.max(1, Math.min(12, Math.floor(length)))
    : 6;
  const active = Math.min(value.length, count - 1);
  return (
    <Stack gap={8}>
      <Label>{label}</Label>
      <View>
        <HStack
          gap={8}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          aria-hidden
        >
          {Array.from({ length: count }, (_, i) => (
            <Box
              key={i}
              style={{
                flex: 1,
                maxWidth: 60,
                height: 56,
                borderRadius: primitive.radius.md,
                borderWidth: 1.5,
                borderColor:
                  focused && i === active
                    ? palette.primary
                    : semantic.controlBorder,
                backgroundColor: palette.surface,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text variant="title" weight="700" tabular>
                {value[i] ? (secure ? "•" : value[i]) : ""}
              </Text>
            </Box>
          ))}
        </HStack>
        <NativeInput
          accessibilityLabel={label}
          value={value}
          onChangeText={(v) => onChange(normalizePIN(v, count))}
          maxLength={count}
          keyboardType="number-pad"
          autoComplete={autoFill ? "sms-otp" : "off"}
          textContentType={autoFill ? "oneTimeCode" : "none"}
          secureTextEntry={secure}
          caretHidden
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            StyleSheet.absoluteFill,
            { color: "transparent", backgroundColor: "transparent" },
          ]}
        />
      </View>
    </Stack>
  );
}
export function PINInput(props: React.ComponentProps<typeof OTPInput>) {
  return (
    <OTPInput {...props} autoFill={false} secure length={props.length ?? 4} />
  );
}
export function MaskedInput({
  format,
  onChangeText,
  ...props
}: TextInputProps & { format: (v: string) => string }) {
  return (
    <TextInput {...props} onChangeText={(v) => onChangeText?.(format(v))} />
  );
}
export type Option = { label: string; value: string; disabled?: boolean };
import { Checkbox, type ChoiceProps } from "./atoms/Checkbox";
export {
  Checkbox,
  type CheckboxProps,
  type ChoiceProps,
} from "./atoms/Checkbox";
export function CheckboxCard(props: ChoiceProps) {
  return (
    <Surface>
      <Checkbox {...props} />
    </Surface>
  );
}
export function CheckboxGroup({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <Stack>
      {options.map((o) => (
        <Checkbox
          key={o.value}
          label={o.label}
          checked={value.includes(o.value)}
          disabled={o.disabled}
          onChange={(v) =>
            onChange(
              v ? [...value, o.value] : value.filter((i) => i !== o.value),
            )
          }
        />
      ))}
    </Stack>
  );
}
export function RadioCard(props: ChoiceProps) {
  return (
    <Surface>
      <RadioButton {...props} />
    </Surface>
  );
}
export function RadioGroup({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Stack accessibilityRole="radiogroup">
      {options.map((o) => (
        <RadioButton
          key={o.value}
          label={o.label}
          checked={value === o.value}
          disabled={o.disabled}
          onChange={() => onChange(o.value)}
        />
      ))}
    </Stack>
  );
}
export type SwitchProps = ChoiceProps & {
  size?: "small" | "medium" | "large";
  labelPlacement?: "start" | "end";
  accessibilityLabel?: string;
  testID?: string;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
};
export function Switch({
  label,
  checked,
  defaultChecked = false,
  disabled,
  onChange,
  description,
  size = "medium",
  labelPlacement = "start",
  accessibilityLabel,
  testID,
  haptic = false,
  style,
}: SwitchProps) {
  const { palette, semantic, appearance } = useTheme();
  const [selected, set] = useControlledState(checked, defaultChecked, onChange);
  const position = useMotionNumber(selected ? 1 : 0);
  const squash = useStateSquash(selected);
  const tap = useHaptics(haptic);
  const width = size === "small" ? 44 : size === "large" ? 58 : 50;
  const height = size === "small" ? 26 : size === "large" ? 34 : 30;
  const thumb = height - 6;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={description}
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={() => {
        if (!disabled) {
          tap();
          set(!selected);
        }
      }}
      style={[
        {
          minHeight: 48,
          minWidth: 48,
          flexDirection: labelPlacement === "end" ? "row-reverse" : "row",
          alignItems: "center",
          gap: 12,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <Stack style={{ flex: 1 }} gap={2}>
        <Text>{label}</Text>
        {description && <Caption>{description}</Caption>}
      </Stack>
      <View
        style={{
          width,
          height,
          borderRadius: height / 2,
          backgroundColor: palette.muted,
          borderWidth: 1,
          borderColor: semantic.controlBorder,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            borderRadius: height / 2,
            opacity: position,
            backgroundColor: palette.primary,
          }}
        />
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 2,
            start: 2,
            width: thumb,
            height: thumb,
            borderRadius: thumb / 2,
            backgroundColor: selected
              ? palette.onPrimary
              : appearance === "dark"
                ? palette.secondary
                : palette.surface,
            borderColor: palette.border,
            borderWidth: 1,
            transform: [
              {
                translateX: position.interpolate({
                  inputRange: [0, 1],
                  outputRange: [
                    0,
                    (width - thumb - 6) * (I18nManager.isRTL ? -1 : 1),
                  ],
                }),
              },
              { scaleY: squash },
            ],
          }}
        />
      </View>
    </Pressable>
  );
}
export const SwitchWithLabel = Switch;
export type SegmentedControlProps = {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  disabled?: boolean;
  /** Use for longer option sets; keeps individual touch targets at least 48 points wide. */
  scrollable?: boolean;
  accessibilityLabel?: string;
  testID?: string;
};
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  disabled = false,
  scrollable,
  accessibilityLabel,
  testID,
}: SegmentedControlProps) {
  const { palette, semantic, appearance } = useTheme();
  const thumbFill =
    appearance === "dark"
      ? mixColor(palette.muted, palette.text, 0.16)
      : palette.surface;
  const enabled = options.filter((o) => !o.disabled);
  const canScroll = scrollable ?? options.length > 4;
  const [selection, set] = useControlledState(
    value,
    defaultValue ?? enabled[0]?.value ?? "",
    onChange,
  );
  const selected = options.some((o) => o.value === selection) ? selection : "";
  const glide = useGlidingIndicator(selected);
  const refs = React.useRef<
    Record<string, React.ElementRef<typeof Pressable> | null>
  >({});
  const tabs = (
    <HStack
      gap={4}
      align="stretch"
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={{ position: "relative" }}
    >
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        aria-hidden
        style={[
          {
            position: "absolute",
            top: 0,
            bottom: 0,
            borderRadius: 10,
            backgroundColor: thumbFill,
            boxShadow: shadows[appearance],
            borderWidth: 1,
            borderColor: semantic.hairline,
          },
          glide.style,
        ]}
      />
      {options.map((o) => {
        const active = o.value === selected;
        const blocked = disabled || !!o.disabled;
        const webKeys =
          Platform.OS === "web"
            ? ({
                tabIndex:
                  !blocked &&
                  (active ||
                    (!enabled.some((v) => v.value === selected) &&
                      o.value === enabled[0]?.value))
                    ? 0
                    : -1,
                onKeyDown: (e: { key: string; preventDefault: () => void }) => {
                  if (blocked || !enabled.length) return;
                  const index = enabled.findIndex((v) => v.value === o.value);
                  const delta =
                    (e.key === "ArrowRight"
                      ? 1
                      : e.key === "ArrowLeft"
                        ? -1
                        : 0) * (I18nManager.isRTL ? -1 : 1);
                  const next =
                    e.key === "Home"
                      ? enabled[0]
                      : e.key === "End"
                        ? enabled[enabled.length - 1]
                        : delta
                          ? enabled[
                              (index + delta + enabled.length) % enabled.length
                            ]
                          : undefined;
                  if (next) {
                    e.preventDefault();
                    set(next.value);
                    refs.current[next.value]?.focus();
                  }
                },
              } as const)
            : {};
        return (
          <Pressable
            {...webKeys}
            key={o.value}
            ref={(r) => {
              refs.current[o.value] = r;
            }}
            onLayout={(e) => glide.measure(o.value, e.nativeEvent.layout)}
            disabled={blocked}
            accessibilityRole="tab"
            accessibilityLabel={o.label}
            accessibilityState={{ selected: active, disabled: blocked }}
            onPress={() => {
              if (!blocked) set(o.value);
            }}
            style={{
              flex: canScroll ? 0 : 1,
              minWidth: 48,
              opacity: blocked ? 0.55 : 1,
              backgroundColor:
                active && !glide.ready ? thumbFill : "transparent",
              minHeight: 48,
              borderRadius: 10,
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
            }}
          >
            <Label
              align="center"
              weight={active ? "700" : "600"}
              color={active ? semantic.onSelected : palette.secondary}
            >
              {o.label}
            </Label>
          </Pressable>
        );
      })}
    </HStack>
  );
  return (
    <Surface
      testID={testID}
      padding={4}
      radius={14}
      glass={false}
      surfaceTone="muted"
      border="none"
    >
      {canScroll ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {tabs}
        </ScrollView>
      ) : (
        tabs
      )}
    </Surface>
  );
}
export const StepperInput = Counter;
export type RatingInputProps = {
  value?: number;
  defaultValue?: number;
  onChange?: (v: number) => void;
  max?: number;
  disabled?: boolean;
  size?: "small" | "medium" | "large";
  label?: string;
  allowClear?: boolean;
  haptic?: boolean;
  testID?: string;
};
export function RatingInput({
  value,
  defaultValue = 0,
  onChange,
  max = 5,
  disabled = false,
  size = "medium",
  label,
  allowClear = false,
  haptic = false,
  testID,
}: RatingInputProps) {
  const count = Number.isFinite(max)
    ? Math.max(1, Math.min(20, Math.floor(max)))
    : 5;
  const [raw, set] = useControlledState(value, defaultValue, onChange);
  const selected = Number.isFinite(raw)
    ? Math.max(0, Math.min(count, Math.round(raw)))
    : 0;
  const { locale, palette } = useTheme();
  const tap = useHaptics(haptic);
  const refs = React.useRef<
    Record<number, React.ElementRef<typeof Pressable> | null>
  >({});
  const choose = (next: number, clear = false) => {
    if (disabled) return;
    tap();
    set(clear && allowClear && next === selected ? 0 : next);
  };
  return (
    <HStack
      testID={testID}
      gap={2}
      accessibilityRole="radiogroup"
      accessibilityLabel={label ?? (locale === "hi-IN" ? "रेटिंग" : "Rating")}
      style={{ flexWrap: "wrap" }}
    >
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const webKeys =
          Platform.OS === "web"
            ? {
                tabIndex:
                  !disabled && (selected === n || (!selected && n === 1))
                    ? (0 as const)
                    : (-1 as const),
                onKeyDown: (e: { key: string; preventDefault: () => void }) => {
                  if (disabled) return;
                  const direction =
                    (e.key === "ArrowRight"
                      ? 1
                      : e.key === "ArrowLeft"
                        ? -1
                        : 0) * (I18nManager.isRTL ? -1 : 1);
                  const next =
                    e.key === "Home"
                      ? 1
                      : e.key === "End"
                        ? count
                        : e.key === "ArrowUp"
                          ? Math.min(count, n + 1)
                          : e.key === "ArrowDown"
                            ? Math.max(1, n - 1)
                            : direction
                              ? Math.max(1, Math.min(count, n + direction))
                              : undefined;
                  if (next) {
                    e.preventDefault();
                    choose(next);
                    refs.current[next]?.focus();
                  }
                },
              }
            : {};
        return (
          <Pressable
            {...webKeys}
            key={n}
            ref={(r) => {
              refs.current[n] = r;
            }}
            accessibilityRole="radio"
            accessibilityLabel={
              locale === "hi-IN"
                ? `${count} में से ${n} स्टार`
                : `${n} of ${count} stars`
            }
            accessibilityState={{ checked: selected === n, disabled }}
            disabled={disabled}
            onPress={() => choose(n, true)}
            style={{
              minWidth: 48,
              minHeight: 48,
              justifyContent: "center",
              alignItems: "center",
              opacity: disabled ? 0.5 : 1,
            }}
          >
            <LiquidGlyph
              name="star"
              color={palette.warning}
              filled={n <= selected}
              size={size === "small" ? 24 : size === "large" ? 36 : 30}
            />
          </Pressable>
        );
      })}
    </HStack>
  );
}
export function FormField({
  label,
  error,
  helper,
  children,
}: React.PropsWithChildren<{
  label?: string;
  error?: string;
  helper?: string;
}>) {
  return (
    <Stack gap={4}>
      {label && <Label>{label}</Label>}
      {children}
      {error ? (
        <ErrorText>{error}</ErrorText>
      ) : helper ? (
        <Caption>{helper}</Caption>
      ) : null}
    </Stack>
  );
}
export function FormGroup({ children }: React.PropsWithChildren) {
  return <Stack gap={16}>{children}</Stack>;
}
export function FormSection({
  title,
  children,
}: React.PropsWithChildren<{ title: string }>) {
  return (
    <Stack>
      <Label>{title}</Label>
      {children}
    </Stack>
  );
}
export const Fieldset = FormSection;
export const ValidationMessage = ErrorText;
export function InputAdornment({ children }: React.PropsWithChildren) {
  return <HStack>{children}</HStack>;
}
export function CharacterCounter({
  value,
  max,
}: {
  value: string;
  max: number;
}) {
  return (
    <Caption tone={value.length > max ? "error" : undefined}>
      {value.length}/{max}
    </Caption>
  );
}
export function AutoComplete({
  options,
  value,
  onChange,
  onSelect,
  label = "Search",
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  onSelect: (o: Option) => void;
  label?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const matches = options.filter((o) =>
    o.label.toLowerCase().includes(value.toLowerCase()),
  );
  return (
    <Stack gap={4}>
      <SearchInput
        label={label}
        value={value}
        onFocus={() => setOpen(true)}
        onChangeText={(v) => {
          onChange(v);
          setOpen(true);
        }}
      />
      <MotionCollapse open={open && matches.length > 0}>
        <Surface>
          {matches.slice(0, 8).map((o) => (
            <Button
              key={o.value}
              label={o.label}
              disabled={o.disabled}
              variant="ghost"
              contentAlign="start"
              onPress={() => {
                onSelect(o);
                setOpen(false);
              }}
            />
          ))}
        </Surface>
      </MotionCollapse>
    </Stack>
  );
}
