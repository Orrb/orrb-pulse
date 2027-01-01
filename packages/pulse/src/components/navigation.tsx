import {
  MotionPressable as Pressable,
  useGlidingIndicator,
  MotionEntrance,
} from "../motion";
import React from "react";
import { ScrollView, Animated, View } from "react-native";
import { primitive, onColor } from "@orrb/pulse-designkit";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme";
import { Stack, HStack, Caption, Heading, Label, Surface } from "./foundations";
import { BackButton, Button } from "./actions";
import { SegmentedControl, type Option } from "./inputs";
import { Timeline } from "./display";
export function AppBar({
  title,
  subtitle,
  onBack,
  actions,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
}) {
  const { palette } = useTheme();
  return (
    <Surface
      radius={0}
      padding={0}
      border="none"
      glass={false}
      style={{
        minHeight: 56,
        justifyContent: "center",
        backgroundColor: palette.background,
      }}
    >
      <HStack gap={8}>
        {onBack && <BackButton onPress={onBack} />}
        <Stack style={{ flex: 1, minWidth: 0 }} gap={2}>
          <Heading variant="title" numberOfLines={1}>
            {title}
          </Heading>
          {subtitle && <Caption numberOfLines={1}>{subtitle}</Caption>}
        </Stack>
        {actions}
      </HStack>
    </Surface>
  );
}
export const NavigationHeader = AppBar;
export function LargeTitleHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <HStack align="flex-end">
      <Stack style={{ flex: 1, minWidth: 0 }} gap={4}>
        <Heading variant="display">{title}</Heading>
        {subtitle && <Caption>{subtitle}</Caption>}
      </Stack>
      {actions}
    </HStack>
  );
}
export type NavigationOption = Option & {
  icon?: React.ReactNode;
  badge?: number;
};
export function BottomNavigation({
  items,
  value,
  onChange,
  floating = false,
  label = "Main navigation",
}: {
  items: NavigationOption[];
  value: string;
  onChange: (v: string) => void;
  floating?: boolean;
  label?: string;
}) {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  const glide = useGlidingIndicator(value);
  return (
    <Surface
      radius={floating ? primitive.radius.pill : 0}
      padding={8}
      elevated={floating}
      style={{
        alignSelf: floating ? "center" : undefined,
        marginBottom: floating ? 8 : 0,
        ...(floating
          ? {}
          : { borderLeftWidth: 0, borderRightWidth: 0, borderBottomWidth: 0 }),
      }}
    >
      <HStack
        align="stretch"
        gap={2}
        accessibilityRole="tablist"
        accessibilityLabel={label}
        style={{
          paddingBottom: Math.max(0, insets.bottom - 8),
          position: "relative",
        }}
      >
        <Animated.View
          pointerEvents="none"
          accessibilityElementsHidden
          style={[
            {
              position: "absolute",
              top: 0,
              bottom: Math.max(0, insets.bottom - 8),
              borderRadius: floating ? 26 : 12,
              backgroundColor: palette.muted,
            },
            glide.style,
          ]}
        />
        {items.map((i) => (
          <Pressable
            key={i.value}
            onLayout={(e) => glide.measure(i.value, e.nativeEvent.layout)}
            accessibilityRole="tab"
            accessibilityState={{
              selected: i.value === value,
              disabled: i.disabled,
            }}
            disabled={i.disabled}
            onPress={() => onChange(i.value)}
            accessibilityLabel={
              i.label + (i.badge ? ", " + i.badge + " new" : "")
            }
            style={{
              flex: floating ? undefined : 1,
              minWidth: floating ? 52 : 0,
              minHeight: floating ? 52 : 50,
              alignItems: "center",
              justifyContent: "center",
              padding: floating ? 0 : 4,
              backgroundColor:
                i.value === value && !glide.ready
                  ? palette.muted
                  : "transparent",
              borderRadius: floating ? 26 : 12,
              gap: 4,
            }}
          >
            {i.icon}
            {!floating && (
              <Caption
                numberOfLines={1}
                align="center"
                weight={i.value === value ? "700" : "500"}
                color={i.value === value ? palette.text : palette.secondary}
              >
                {i.label}
              </Caption>
            )}
            {!floating && !!i.badge && (
              <View
                pointerEvents="none"
                style={{
                  position: "absolute",
                  top: 2,
                  left: "50%",
                  marginLeft: 6,
                  minWidth: 18,
                  paddingHorizontal: 4,
                  borderRadius: 9,
                  backgroundColor: palette.error,
                }}
              >
                <Caption
                  align="center"
                  weight="700"
                  color={onColor(palette.error)}
                  style={{ fontSize: 11, lineHeight: 18 }}
                >
                  {i.badge > 99 ? "99+" : i.badge}
                </Caption>
              </View>
            )}
            {floating && !!i.badge && (
              <View
                pointerEvents="none"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: palette.error,
                }}
              />
            )}
          </Pressable>
        ))}
      </HStack>
    </Surface>
  );
}
export function FloatingTabBar(
  props: React.ComponentProps<typeof BottomNavigation>,
) {
  return <BottomNavigation {...props} floating />;
}
export const Tabs = SegmentedControl;
export function ScrollableTabs({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  const { palette } = useTheme();
  const glide = useGlidingIndicator(value);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <HStack accessibilityRole="tablist" style={{ position: "relative" }}>
        <Animated.View
          pointerEvents="none"
          accessibilityElementsHidden
          style={[
            {
              position: "absolute",
              top: 0,
              bottom: 0,
              borderRadius: 12,
              backgroundColor: palette.primary,
            },
            glide.style,
          ]}
        />
        {options.map((o) => (
          <Pressable
            key={o.value}
            onLayout={(e) => glide.measure(o.value, e.nativeEvent.layout)}
            accessibilityRole="tab"
            accessibilityState={{
              selected: o.value === value,
              disabled: o.disabled,
            }}
            disabled={o.disabled}
            onPress={() => onChange(o.value)}
            style={{
              paddingHorizontal: 16,
              minHeight: 48,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              backgroundColor:
                o.value === value && !glide.ready
                  ? palette.primary
                  : "transparent",
            }}
          >
            <Caption
              weight="600"
              color={o.value === value ? palette.onPrimary : palette.text}
            >
              {o.label}
            </Caption>
          </Pressable>
        ))}
      </HStack>
    </ScrollView>
  );
}
export function TabView({
  options,
  value,
  onChange,
  render,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  render: (v: string) => React.ReactNode;
}) {
  return (
    <Stack>
      <Tabs options={options} value={value} onChange={onChange} />
      <MotionEntrance transitionKey={value}>{render(value)}</MotionEntrance>
    </Stack>
  );
}
export function NavigationRail({
  items,
  value,
  onChange,
}: {
  items: NavigationOption[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Surface>
      <Stack>
        {items.map((i) => (
          <Button
            key={i.value}
            label={i.label}
            icon={i.icon}
            contentAlign="start"
            disabled={i.disabled}
            variant={i.value === value ? "primary" : "ghost"}
            onPress={() => onChange(i.value)}
          />
        ))}
      </Stack>
    </Surface>
  );
}
export function Stepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <Timeline
      items={steps.map((title, i) => ({
        id: String(i),
        title,
        detail: i === current ? "Current step" : undefined,
        complete: i < current,
      }))}
    />
  );
}
export function ProgressStepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  const index = Number.isFinite(current)
    ? Math.max(0, Math.min(steps.length - 1, Math.floor(current)))
    : 0;
  const { palette } = useTheme();
  return (
    <Stack gap={8}>
      <HStack justify="space-between" wrap="wrap">
        <Label>{steps[index]}</Label>
        <Caption>
          Step {steps.length ? index + 1 : 0} of {steps.length}
        </Caption>
      </HStack>
      <HStack
        gap={6}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Progress"
        accessibilityValue={{
          min: 0,
          max: steps.length,
          now: steps.length ? index + 1 : 0,
        }}
      >
        {steps.map((step, i) => (
          <View
            key={step + i}
            style={{
              flex: 1,
              height: 6,
              borderRadius: 3,
              backgroundColor: i <= index ? palette.primary : palette.muted,
            }}
          />
        ))}
      </HStack>
    </Stack>
  );
}
export function StickyHeader({ children }: React.PropsWithChildren) {
  return (
    <Surface radius={0} padding={12}>
      {children}
    </Surface>
  );
}
export function StickyFooter({ children }: React.PropsWithChildren) {
  return (
    <Surface radius={0} padding={12} style={{ borderTopWidth: 1 }}>
      <HStack justify="space-between">{children}</HStack>
    </Surface>
  );
}
