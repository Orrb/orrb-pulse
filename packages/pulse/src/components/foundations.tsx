import { MotionPressable as Pressable } from "../motion";
import React, { useSyncExternalStore } from "react";
import {
  View as NativeView,
  Text as NativeText,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Dimensions,
  type ViewProps,
  type TextProps as NativeTextProps,
  type TextStyle,
  type ViewStyle,
  type ScrollViewProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import {
  primitive,
  shadows,
  type Tone,
  toneColor,
} from "@orrb/pulse-designkit";
import { useTheme } from "../theme";
export type LayoutProps = ViewProps & {
  gap?: number;
  padding?: number;
  direction?: "row" | "column";
  align?: ViewStyle["alignItems"];
  justify?: ViewStyle["justifyContent"];
};
/** Layout-only shorthands. Numbers are logical points, and native percentages remain supported. */
export type BoxLayout = {
  /** Space between children, in logical points. */
  gap?: number;
  rowGap?: number;
  columnGap?: number;
  padding?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  paddingStart?: number;
  paddingEnd?: number;
  margin?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  marginStart?: number;
  marginEnd?: number;
  direction?: ViewStyle["flexDirection"];
  align?: ViewStyle["alignItems"];
  justify?: ViewStyle["justifyContent"];
  alignSelf?: ViewStyle["alignSelf"];
  wrap?: ViewStyle["flexWrap"];
  flex?: number;
  grow?: number;
  shrink?: number;
  basis?: ViewStyle["flexBasis"];
  width?: ViewStyle["width"];
  height?: ViewStyle["height"];
  minWidth?: ViewStyle["minWidth"];
  maxWidth?: ViewStyle["maxWidth"];
  minHeight?: ViewStyle["minHeight"];
  maxHeight?: ViewStyle["maxHeight"];
  aspectRatio?: number;
  overflow?: ViewStyle["overflow"];
  /** Semantic surface fill; no border or blur is added. */
  background?: "background" | "surface" | "elevated" | "muted" | "transparent";
  radius?: number;
};
export type BoxResponsiveLayout = Partial<
  Record<"compact" | "medium" | "expanded", BoxLayout>
>;
export type BoxProps = ViewProps &
  BoxLayout & {
    /** Viewport overrides: compact <360, medium >=600, expanded >=900. */
    responsive?: BoxResponsiveLayout;
    /** Native/View ref, using the React 19 ref-as-prop contract. */
    ref?: React.Ref<NativeView>;
  };
const noSubscription = () => () => {};
const noViewport = () => 0;
const getViewport = () => Dimensions.get("window").width;
const subscribeViewport = (listener: () => void) => {
  const subscription = Dimensions.addEventListener("change", listener);
  return () => subscription.remove();
};
const serverViewport = () => primitive.breakpoints.compact;
function nonnegative(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, value)
    : undefined;
}
function finite(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}
/** Normalize numeric text from Storybook without accepting invalid CSS dimensions. */
function dimension(value: ViewStyle["width"]): ViewStyle["width"] {
  if (typeof value === "number") return nonnegative(value);
  if (typeof value !== "string") return value;
  if (value === "auto" || /^\d+(?:\.\d+)?%$/.test(value)) return value;
  return /^\d+(?:\.\d+)?$/.test(value) ? nonnegative(Number(value)) : undefined;
}
/** A layout primitive: no automatic layout animations, wrappers, or touch behavior. */
export function Box({
  gap,
  rowGap,
  columnGap,
  padding,
  paddingHorizontal,
  paddingVertical,
  paddingStart,
  paddingEnd,
  margin,
  marginHorizontal,
  marginVertical,
  marginStart,
  marginEnd,
  direction,
  align,
  justify,
  alignSelf,
  wrap,
  flex,
  grow,
  shrink,
  basis,
  width,
  height,
  minWidth,
  maxWidth,
  minHeight,
  maxHeight,
  aspectRatio,
  overflow,
  background,
  radius,
  responsive,
  style,
  ...props
}: BoxProps) {
  const { palette } = useTheme();
  const hasResponsive = Boolean(responsive && Object.keys(responsive).length);
  // Static Boxes do not attach a viewport listener.
  const viewport = useSyncExternalStore(
    hasResponsive ? subscribeViewport : noSubscription,
    hasResponsive ? getViewport : noViewport,
    hasResponsive ? serverViewport : noViewport,
  );
  const base: BoxLayout = {
    gap,
    rowGap,
    columnGap,
    padding,
    paddingHorizontal,
    paddingVertical,
    paddingStart,
    paddingEnd,
    margin,
    marginHorizontal,
    marginVertical,
    marginStart,
    marginEnd,
    direction,
    align,
    justify,
    alignSelf,
    wrap,
    flex,
    grow,
    shrink,
    basis,
    width,
    height,
    minWidth,
    maxWidth,
    minHeight,
    maxHeight,
    aspectRatio,
    overflow,
    background,
    radius,
  };
  const layout: BoxLayout = {
    ...base,
    ...(viewport < primitive.breakpoints.compact ? responsive?.compact : {}),
    ...(viewport >= primitive.breakpoints.medium ? responsive?.medium : {}),
    ...(viewport >= primitive.breakpoints.expanded ? responsive?.expanded : {}),
  };
  const resolved: ViewStyle = {
    gap: nonnegative(layout.gap),
    rowGap: nonnegative(layout.rowGap),
    columnGap: nonnegative(layout.columnGap),
    padding: nonnegative(layout.padding),
    paddingHorizontal: nonnegative(layout.paddingHorizontal),
    paddingVertical: nonnegative(layout.paddingVertical),
    paddingStart: nonnegative(layout.paddingStart),
    paddingEnd: nonnegative(layout.paddingEnd),
    margin: finite(layout.margin),
    marginHorizontal: finite(layout.marginHorizontal),
    marginVertical: finite(layout.marginVertical),
    marginStart: finite(layout.marginStart),
    marginEnd: finite(layout.marginEnd),
    flexDirection: layout.direction,
    alignItems: layout.align,
    justifyContent: layout.justify,
    alignSelf: layout.alignSelf,
    flexWrap: layout.wrap,
    flex: finite(layout.flex),
    flexGrow: nonnegative(layout.grow),
    flexShrink: nonnegative(layout.shrink),
    flexBasis: dimension(layout.basis),
    width: dimension(layout.width),
    height: dimension(layout.height),
    minWidth: dimension(layout.minWidth) ?? 0,
    maxWidth: dimension(layout.maxWidth),
    minHeight: dimension(layout.minHeight),
    maxHeight: dimension(layout.maxHeight),
    aspectRatio:
      typeof layout.aspectRatio === "number" &&
      Number.isFinite(layout.aspectRatio) &&
      layout.aspectRatio > 0
        ? layout.aspectRatio
        : undefined,
    overflow: layout.overflow,
    backgroundColor:
      layout.background === "transparent"
        ? "transparent"
        : layout.background
          ? palette[layout.background]
          : undefined,
    borderRadius: nonnegative(layout.radius),
  };
  return <NativeView {...props} style={[resolved, style]} />;
}
export const View = Box;
export type StackDensity = "compact" | "comfortable" | "spacious";
export type StackProps = BoxProps & {
  /** Preset child spacing; an explicit gap (including zero) takes precedence. */
  density?: StackDensity;
};
const stackGaps: Record<StackDensity, number> = {
  compact: primitive.spacing.sm,
  comfortable: primitive.spacing.md,
  spacious: primitive.spacing.xl,
};
/** Flow layout built on Box. No wrappers are added around children. */
export function Stack({
  density = "comfortable",
  gap,
  direction = "column",
  ...props
}: StackProps) {
  return (
    <Box
      {...props}
      direction={direction}
      gap={gap ?? stackGaps[density] ?? stackGaps.comfortable}
    />
  );
}
export const VStack = Stack;
export type HStackProps = StackProps & {
  /** Stack vertically below the compact breakpoint; explicit responsive overrides win. */
  collapseOnCompact?: boolean;
};
/** Row-first Stack; preserves logical reading order on compact devices. */
export function HStack({
  align,
  direction = "row",
  collapseOnCompact = false,
  responsive,
  ...props
}: HStackProps) {
  return (
    <Stack
      {...props}
      align={align ?? "center"}
      direction={direction}
      responsive={
        collapseOnCompact
          ? {
              ...responsive,
              compact: {
                direction: "column",
                align: align ?? "stretch",
                ...responsive?.compact,
              },
            }
          : responsive
      }
    />
  );
}
export const Row = HStack;
export const Column = VStack;
export const Flex = Box;
export function Container({
  style,
  padding = primitive.spacing.lg,
  ...props
}: LayoutProps) {
  return (
    <Box
      padding={padding}
      style={[{ width: "100%", maxWidth: 760, alignSelf: "center" }, style]}
      {...props}
    />
  );
}
export function Screen({ children, style, ...props }: ViewProps) {
  const { palette } = useTheme();
  return (
    <SafeAreaView
      {...props}
      style={[{ flex: 1, backgroundColor: palette.background }, style]}
    >
      {children}
    </SafeAreaView>
  );
}
export const ScreenContainer = Screen;
export const SafeAreaContainer = SafeAreaView;
export function KeyboardAwareContainer({
  children,
  style,
  ...props
}: ViewProps) {
  return (
    <KeyboardAvoidingView
      {...props}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[{ flex: 1 }, style]}
    >
      {children}
    </KeyboardAvoidingView>
  );
}
export function ScrollContainer({
  contentContainerStyle,
  ...props
}: ScrollViewProps & { ref?: React.Ref<ScrollView> }) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
      {...props}
      contentContainerStyle={[
        {
          padding: primitive.spacing.lg,
          paddingBottom: primitive.spacing.xl,
          gap: primitive.spacing.lg,
        },
        contentContainerStyle,
      ]}
    />
  );
}
export const ResponsiveContainer = Container;
export function Grid({
  children,
  columns = 2,
  gap = primitive.spacing.md,
  compactColumns,
}: React.PropsWithChildren<{
  columns?: number;
  gap?: number;
  /** Optional column count below 360 logical points. */ compactColumns?: number;
}>) {
  const items = React.Children.toArray(children);
  const width = useSyncExternalStore(
    compactColumns === undefined ? noSubscription : subscribeViewport,
    compactColumns === undefined ? noViewport : getViewport,
    serverViewport,
  );
  const requested =
    compactColumns !== undefined && width < primitive.breakpoints.compact
      ? compactColumns
      : columns;
  const count = Number.isFinite(requested)
    ? Math.min(24, Math.max(1, Math.floor(requested)))
    : 2;
  return (
    <Stack gap={gap}>
      {Array.from({ length: Math.ceil(items.length / count) }, (_, i) => (
        <HStack key={i} gap={gap} align="stretch">
          {Array.from({ length: count }, (_, j) => (
            <Box key={j} style={{ flex: 1 }}>
              {items[i * count + j]}
            </Box>
          ))}
        </HStack>
      ))}
    </Stack>
  );
}
export function Spacer({ size }: { size?: number }) {
  return (
    <NativeView
      style={
        size !== undefined
          ? { width: nonnegative(size), height: nonnegative(size) }
          : { flex: 1 }
      }
    />
  );
}
export type DividerProps = ViewProps & {
  orientation?: "horizontal" | "vertical";
  /** Logical thickness; omit for the platform hairline. */
  thickness?: number;
  /** Spacing along the main divider axis. */
  inset?: number;
  color?: string;
  strong?: boolean;
};
export function Divider({
  orientation = "horizontal",
  thickness,
  inset = 0,
  color,
  strong = false,
  style,
  ...props
}: DividerProps) {
  const { palette, semantic } = useTheme();
  const width =
    typeof thickness === "number" && Number.isFinite(thickness) && thickness > 0
      ? thickness
      : StyleSheet.hairlineWidth;
  const margin = nonnegative(inset) ?? 0;
  return (
    <NativeView
      {...props}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      aria-hidden
      style={[
        orientation === "vertical"
          ? { width, alignSelf: "stretch", marginVertical: margin }
          : { height: width, alignSelf: "stretch", marginHorizontal: margin },
        {
          backgroundColor:
            color ?? (strong ? semantic.controlBorder : palette.border),
        },
        style,
      ]}
    />
  );
}
export type SurfaceTone = "surface" | "elevated" | "muted";
export type SurfaceBorder = "default" | "none" | "subtle" | "strong";
export type SurfaceProps = Omit<BoxProps, "background"> & {
  /** Force glass or solid; otherwise inherit the theme material. */
  glass?: boolean;
  /** Blur intensity, only when glass is enabled and permitted. */
  material?: "clear" | "frost" | "smoked";
  /** Backward-compatible raised-surface flag; surfaceTone takes precedence. */
  elevated?: boolean;
  /** Semantic fill when glass is disabled or accessibility requires a solid surface. */
  surfaceTone?: SurfaceTone;
  /** Decorative border treatment; strong uses the contrast-aware control border. */
  border?: SurfaceBorder;
  /** Ambient top edge; defaults to enabled for Obsidian glass surfaces unless border is none. */
  highlight?: boolean;
};
/** A single layout surface with non-interactive, absolute glass/edge decoration. */
export function Surface({
  glass,
  material = "frost",
  radius = primitive.radius.lg,
  elevated = false,
  surfaceTone,
  border = "default",
  highlight,
  children,
  style,
  padding = primitive.spacing.lg,
  overflow = "hidden",
  ...props
}: SurfaceProps) {
  const t = useTheme();
  const obsidian = t.themeFamily === "obsidian";
  const blur = (glass ?? t.visualStyle === "glass") && !t.reducedTransparency;
  const tone = surfaceTone ?? (elevated ? "elevated" : "surface");
  const fill = t.palette[tone] ?? t.palette.surface;
  const showHighlight = highlight ?? (obsidian && blur && border !== "none");
  const borderColor =
    border === "strong"
      ? t.semantic.controlBorder
      : border === "subtle"
        ? t.semantic.hairline
        : blur
          ? t.palette.glassBorder
          : obsidian
            ? t.semantic.hairline
            : t.palette.border;
  return (
    <Box
      {...props}
      radius={radius}
      padding={padding}
      overflow={overflow}
      style={[
        {
          borderWidth: border === "none" ? 0 : 1,
          borderColor,
          backgroundColor: blur ? "transparent" : fill,
          boxShadow: elevated && !blur ? shadows[t.appearance] : undefined,
        },
        style,
      ]}
    >
      {blur && (
        <>
          <BlurView
            pointerEvents="none"
            intensity={primitive.glass[material] ?? primitive.glass.frost}
            tint={t.appearance}
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <NativeView
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.palette.glass },
            ]}
          />
        </>
      )}
      {showHighlight && (
        <NativeView
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{
            position: "absolute",
            top: 0,
            left: 8,
            right: 8,
            height: StyleSheet.hairlineWidth,
            backgroundColor: t.semantic.topHighlight,
          }}
        />
      )}
      {children}
    </Box>
  );
}
export function GlassSurface(props: SurfaceProps) {
  return <Surface {...props} glass />;
}
export function Overlay({ children, style, ...props }: ViewProps) {
  return (
    <NativeView {...props} style={[StyleSheet.absoluteFill, style]}>
      {children}
    </NativeView>
  );
}
export function Backdrop({
  onPress,
  label = "Dismiss",
}: {
  onPress: () => void;
  label?: string;
}) {
  const { palette } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[StyleSheet.absoluteFill, { backgroundColor: palette.scrim }]}
    />
  );
}
export const AbsoluteContainer = Overlay;
export function AspectRatioContainer({
  ratio = 1,
  style,
  ...props
}: ViewProps & { ratio?: number }) {
  return (
    <Box
      {...props}
      style={[
        { aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : 1 },
        style,
      ]}
    />
  );
}
export type TextProps = NativeTextProps & {
  /** Semantic typography scale. */
  variant?: keyof typeof primitive.typography;
  tone?: Tone;
  muted?: boolean;
  weight?: "300" | "400" | "500" | "600" | "700" | "800";
  /** Explicit foreground wins over semantic tone and muted. */
  color?: string;
  align?: TextStyle["textAlign"];
  /** Positive logical points; omitted uses the Obsidian scale or native legacy spacing. */
  lineHeight?: number;
  letterSpacing?: number;
  /** Tabular numerals when true; proportional numerals when false. */
  tabular?: boolean;
};
export function Text({
  variant = "body",
  tone,
  muted,
  weight = "400",
  color,
  align,
  lineHeight,
  letterSpacing,
  tabular,
  style,
  ...props
}: TextProps) {
  const t = useTheme();
  const { palette, typography } = t;
  const fontSize = primitive.typography[variant] ?? primitive.typography.body;
  // Avoid a fixed token line height when callers explicitly replace the font size.
  const customFontSize = style && StyleSheet.flatten(style)?.fontSize;
  const metric =
    typeof lineHeight === "number" &&
    Number.isFinite(lineHeight) &&
    lineHeight > 0
      ? lineHeight
      : t.themeFamily === "obsidian" &&
          (customFontSize == null || customFontSize === fontSize)
        ? (typography.lineHeights[variant] ?? typography.lineHeights.body)
        : undefined;
  return (
    <NativeText
      {...props}
      style={[
        {
          color:
            color ??
            (tone
              ? toneColor(palette, tone)
              : muted
                ? palette.secondary
                : palette.text),
          fontSize,
          fontWeight: weight,
          textAlign: align,
          lineHeight: metric,
          letterSpacing: finite(letterSpacing),
          fontVariant:
            tabular === undefined
              ? undefined
              : [tabular ? "tabular-nums" : "proportional-nums"],
          ...(t.themeFamily === "obsidian"
            ? { minWidth: 0, flexShrink: 1 }
            : {}),
        },
        style,
      ]}
    />
  );
}
export type HeadingProps = TextProps & {
  /** Document heading level on web; native exposes the header role. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};
export function Heading({ level, ...props }: HeadingProps) {
  const webLevel =
    Platform.OS === "web" &&
    level !== undefined &&
    Number.isInteger(level) &&
    level >= 1 &&
    level <= 6
      ? { "aria-level": level }
      : {};
  return (
    <Text
      accessibilityRole="header"
      variant="heading"
      weight="700"
      {...webLevel}
      {...props}
    />
  );
}
export function Paragraph(props: TextProps) {
  return <Text {...props} />;
}
export function Caption(props: TextProps) {
  return <Text variant="caption" muted {...props} />;
}
export function Label(props: TextProps) {
  return <Text variant="small" weight="600" {...props} />;
}
export const HelperText = Caption;
export function ErrorText(props: TextProps) {
  return (
    <Text
      variant="small"
      tone="error"
      accessibilityLiveRegion="polite"
      {...props}
    />
  );
}
export function HighlightedText(props: TextProps) {
  return <Text weight="700" {...props} />;
}
export function TruncatedText(props: TextProps) {
  return <Text numberOfLines={1} {...props} />;
}
export function ExpandableText({ children, ...props }: TextProps) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <Stack gap={4}>
      <Text {...props} numberOfLines={expanded ? undefined : 3}>
        {children}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((v) => !v)}
      >
        <Label>{expanded ? "Show less" : "Read more"}</Label>
      </Pressable>
    </Stack>
  );
}
export type NumberFormattingProps = {
  /** BCP 47 locale; defaults to the current Pulse locale. */
  locale?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  useGrouping?: boolean;
  /** Used for null, nonfinite or unformattable values. */
  fallback?: string;
};
export type NumericTextProps = TextProps &
  NumberFormattingProps & {
    /** When supplied, renders a formatted number instead of children. */
    value?: number | null;
    /** Percent input is a ratio: 0.98 renders 98%. */
    format?: "decimal" | "percent";
  };
function fractionDigits(
  minimum?: number,
  maximum?: number,
): Intl.NumberFormatOptions {
  const clamp = (v?: number) =>
    typeof v === "number" && Number.isFinite(v)
      ? Math.min(20, Math.max(0, Math.floor(v)))
      : undefined;
  const min = clamp(minimum);
  const max = clamp(maximum);
  return {
    minimumFractionDigits: min,
    maximumFractionDigits:
      max === undefined ? undefined : Math.max(min ?? 0, max),
  };
}
// Bound the reusable Intl formatters; list rows can share the same locale/format.
const numberFormatters = new Map<string, Intl.NumberFormat>();
function formattedNumber(
  value: number | null,
  locale: string,
  options: Intl.NumberFormatOptions,
  fallback: string,
  defaultLocale: string,
): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  for (const lang of new Set([locale, defaultLocale, "en-IN"])) {
    try {
      const key = JSON.stringify([lang, options]);
      let formatter = numberFormatters.get(key);
      if (!formatter) {
        formatter = new Intl.NumberFormat(lang, options);
        if (numberFormatters.size >= 64) {
          const oldest = numberFormatters.keys().next().value;
          if (oldest !== undefined) numberFormatters.delete(oldest);
        }
        numberFormatters.set(key, formatter);
      }
      return formatter.format(value);
    } catch {
      // Invalid locale or options must not crash the consuming ride screen.
    }
  }
  return fallback;
}
export function NumericText({
  value,
  format = "decimal",
  locale,
  minimumFractionDigits,
  maximumFractionDigits,
  useGrouping = true,
  fallback = "—",
  tabular = true,
  children,
  ...props
}: NumericTextProps) {
  const { locale: themeLocale } = useTheme();
  const display =
    value === undefined
      ? children
      : formattedNumber(
          value,
          locale ?? themeLocale,
          {
            style: format === "percent" ? "percent" : "decimal",
            useGrouping,
            ...fractionDigits(minimumFractionDigits, maximumFractionDigits),
          },
          fallback,
          themeLocale,
        );
  return (
    <Text {...props} tabular={tabular}>
      {display}
    </Text>
  );
}
export type CurrencyTextProps = TextProps &
  NumberFormattingProps & {
    amount: number;
    currencyCode?: string;
    currencyDisplay?: "symbol" | "narrowSymbol" | "code" | "name";
  };
export function CurrencyText({
  amount,
  locale,
  currencyCode = "INR",
  currencyDisplay = "symbol",
  minimumFractionDigits,
  maximumFractionDigits,
  useGrouping = true,
  fallback = "—",
  children: _children,
  ...props
}: CurrencyTextProps) {
  const { locale: themeLocale } = useTheme();
  const display = formattedNumber(
    amount,
    locale ?? themeLocale,
    {
      style: "currency",
      currency: currencyCode,
      currencyDisplay,
      useGrouping,
      ...fractionDigits(minimumFractionDigits, maximumFractionDigits),
    },
    fallback,
    themeLocale,
  );
  return <NumericText {...props}>{display}</NumericText>;
}
export type LinkProps = TextProps & {
  onPress: () => void;
  disabled?: boolean;
  /** Hide the underline only when position already identifies the link. */
  underline?: boolean;
};
export function Link({
  onPress,
  disabled = false,
  underline = true,
  children,
  style,
  ...props
}: LinkProps) {
  return (
    <Text
      weight="500"
      {...props}
      accessibilityRole="link"
      accessibilityState={{ ...props.accessibilityState, disabled }}
      disabled={disabled}
      onPress={disabled ? undefined : onPress}
      style={[
        {
          textDecorationLine: underline ? "underline" : "none",
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
