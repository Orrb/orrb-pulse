import { MotionPressable as Pressable, useMotionNumber } from "../motion";
import React from "react";
import {
  ActivityIndicator as NativeIndicator,
  Animated,
  View,
  StyleSheet,
  Image,
  FlatList,
  SectionList as NativeSectionList,
  ScrollView,
  RefreshControl,
  type FlatListProps,
  type ImageSourcePropType,
  type SectionListProps,
} from "react-native";
import {
  toneColor,
  toneSurface,
  mixColor,
  clamp,
  primitive,
  onColor,
  type Tone,
} from "@orrb/pulse-designkit";
import { useTheme, useReducedMotion } from "../theme";
import { motionEasing } from "../motion";
import {
  Box,
  Stack,
  HStack,
  Text,
  Label,
  Caption,
  Surface,
  Heading,
  NumericText,
  Divider,
  type SurfaceProps,
} from "./foundations";
import { Button, IconButton } from "./actions";
import { Accordion } from "./molecules/Accordion";
import { Icon, type IconName } from "./icons";
import { Badge } from "./atoms/Badge";
import { Chip } from "./atoms/Chip";
import { Avatar, type AvatarPerson } from "./atoms/Avatar";
export { Badge, type BadgeColor, type BadgeProps } from "./atoms/Badge";
export { Chip, type ChipProps } from "./atoms/Chip";
export {
  Avatar,
  type AvatarPerson,
  type AvatarProps,
  type AvatarStatus,
} from "./atoms/Avatar";
export function StatusBadge({
  tone,
  status,
  ...props
}: React.ComponentProps<typeof Badge> & {
  status?: "active" | "pending" | "failed" | "success" | "inactive";
}) {
  const semantic: Tone =
    status === "active" || status === "success"
      ? "success"
      : status === "pending"
        ? "warning"
        : status === "failed"
          ? "error"
          : "neutral";
  return <Badge {...props} tone={tone ?? semantic} />;
}
export function FilterChip({
  onToggle,
  selected = false,
  onPress,
  ...props
}: React.ComponentProps<typeof Chip> & {
  onToggle?: (selected: boolean) => void;
}) {
  return (
    <Chip
      {...props}
      selected={selected}
      onPress={onToggle ? () => onToggle(!selected) : onPress}
    />
  );
}
export function StatusChip({
  label,
  tone = "neutral",
}: React.ComponentProps<typeof Badge>) {
  const { palette } = useTheme();
  return (
    <Box
      style={{
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: primitive.radius.pill,
        backgroundColor: toneSurface(palette, tone),
        alignSelf: "flex-start",
      }}
    >
      <StatusIndicator label={label ?? "Status"} tone={tone} />
    </Box>
  );
}
export function AvatarGroup({
  people,
  max = 4,
  size = 36,
  overlap = 10,
  layout = "overlap",
  onPress,
  onMemberPress,
}: {
  people: AvatarPerson[];
  max?: number;
  size?: number;
  overlap?: number;
  layout?: "overlap" | "spaced" | "stacked";
  onPress?: () => void;
  onMemberPress?: (person: AvatarPerson) => void;
}) {
  const { palette: p } = useTheme();
  const visible = people.slice(0, Math.max(0, max)),
    rest = people.length - visible.length;
  const combined = layout === "overlap";
  const spacing = Math.max(0, Math.min(size - 8, overlap));
  const items = (
    <Box
      direction={layout === "stacked" ? "column" : "row"}
      align="center"
      gap={combined ? 0 : 6}
    >
      {visible.map((person, i) => (
        <Box
          key={person.id ?? person.name + "-" + i}
          style={{
            marginLeft: combined && i > 0 ? -spacing : 0,
            zIndex: visible.length - i,
          }}
        >
          <Avatar
            {...person}
            size={size}
            bordered={combined}
            onPress={onMemberPress ? () => onMemberPress(person) : undefined}
          />
        </Box>
      ))}
      {rest > 0 && (
        <Box
          accessible
          accessibilityLabel={rest + " more members"}
          style={{
            marginLeft: combined && visible.length ? -spacing : 0,
            zIndex: 0,
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: p.surface,
            borderWidth: combined ? 2 : 0,
            backgroundColor: p.muted,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text weight="700" variant="small">
            +{rest}
          </Text>
        </Box>
      )}
    </Box>
  );
  return onPress && !onMemberPress ? (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={people.length + " members, show group"}
    >
      {items}
    </Pressable>
  ) : (
    <HStack>
      {items}
      {onPress && (
        <Button label="View group" variant="ghost" onPress={onPress} />
      )}
    </HStack>
  );
}
export function InformationCard({
  title,
  description,
  children,
  ...props
}: SurfaceProps & { title: string; description?: string }) {
  return (
    <Surface {...props}>
      <Stack gap={8}>
        <Heading variant="title">{title}</Heading>
        {description && <Text muted>{description}</Text>}
        {children}
      </Stack>
    </Surface>
  );
}
export function SummaryCard({
  items,
  footer,
  children,
  ...props
}: React.ComponentProps<typeof InformationCard> & {
  items?: { label: string; value: string }[];
  footer?: React.ReactNode;
}) {
  return (
    <InformationCard {...props}>
      {items && <KeyValueList items={items} />}
      {children}
      {footer && (
        <>
          <Divider />
          {footer}
        </>
      )}
    </InformationCard>
  );
}
export function StatisticCard({
  title,
  value,
  detail,
  tone,
}: {
  title: string;
  value: string;
  detail?: string;
  tone?: Tone;
}) {
  return (
    <Surface>
      <Stack gap={6}>
        <Caption>{title}</Caption>
        <Heading variant="display" tone={tone}>
          {value}
        </Heading>
        {detail && <Caption>{detail}</Caption>}
      </Stack>
    </Surface>
  );
}
export function KPICard({
  trend,
  trendLabel,
  ...props
}: React.ComponentProps<typeof StatisticCard> & {
  trend?: number;
  trendLabel?: string;
}) {
  return (
    <Surface>
      <Stack gap={6}>
        <Caption>{props.title}</Caption>
        <Heading variant="display" tone={props.tone}>
          {props.value}
        </Heading>
        {props.detail && <Caption>{props.detail}</Caption>}
        {trend !== undefined && (
          <HStack gap={4}>
            <Icon
              name={trend >= 0 ? "arrow-up" : "arrow-down"}
              tone={trend >= 0 ? "success" : "error"}
              size={14}
            />
            <Caption tone={trend >= 0 ? "success" : "error"} weight="600">
              {trend >= 0 ? "+" : ""}
              {trend}% {trendLabel ?? "vs prior period"}
            </Caption>
          </HStack>
        )}
      </Stack>
    </Surface>
  );
}
export function StatusCard({
  title,
  status,
  tone,
  children,
}: React.PropsWithChildren<{ title: string; status: string; tone?: Tone }>) {
  return (
    <InformationCard title={title}>
      <Badge label={status} tone={tone} />
      {children}
    </InformationCard>
  );
}
export function SelectionCard({
  title,
  description,
  selected,
  onPress,
  disabled = false,
}: {
  title: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { palette, semantic } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      style={{ opacity: disabled ? 0.5 : 1 }}
      onPress={onPress}
    >
      <Surface
        surfaceTone={selected ? "elevated" : "surface"}
        style={{
          borderColor: selected ? palette.primary : palette.border,
          borderWidth: 1.5,
        }}
      >
        <HStack>
          <Stack style={{ flex: 1 }} gap={4}>
            <Label>{title}</Label>
            {description && <Caption>{description}</Caption>}
          </Stack>
          <Box
            style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              borderWidth: 2,
              alignItems: "center",
              justifyContent: "center",
              borderColor: selected ? palette.primary : semantic.controlBorder,
              backgroundColor: selected ? palette.primary : "transparent",
            }}
          >
            {selected && (
              <Icon
                name="check"
                size={14}
                strokeWidth={3}
                color={palette.onPrimary}
              />
            )}
          </Box>
        </HStack>
      </Surface>
    </Pressable>
  );
}
export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  disabled,
}: {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
}) {
  const content = (
    <HStack gap={12} style={{ minHeight: 56, paddingVertical: 8 }}>
      {leading}
      <Stack style={{ flex: 1 }} gap={4}>
        <Text weight="600">{title}</Text>
        {subtitle && <Caption>{subtitle}</Caption>}
      </Stack>
      {trailing ??
        (onPress ? (
          <Icon name="chevron-right" size={18} muted mirror="auto" />
        ) : null)}
    </HStack>
  );
  return onPress ? (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}>
      {content}
    </Pressable>
  ) : (
    content
  );
}
export function List<T>(props: FlatListProps<T>) {
  return <FlatList {...props} keyboardShouldPersistTaps="handled" />;
}
export const VirtualizedList = List;
export function SectionList<T, S = Record<string, unknown>>(
  props: SectionListProps<T, S>,
) {
  return <NativeSectionList {...props} keyboardShouldPersistTaps="handled" />;
}
export { Accordion, type AccordionProps } from "./molecules/Accordion";
export function AccordionGroup({
  items,
}: {
  items: { id: string; title: string; content: React.ReactNode }[];
}) {
  return (
    <Stack>
      {items.map((i) => (
        <Accordion key={i.id} title={i.title}>
          {i.content}
        </Accordion>
      ))}
    </Stack>
  );
}
export const ExpandableList = AccordionGroup;
export const ExpandableContainer = Accordion;
export const CollapsibleContainer = Accordion;
export function Timeline({
  items,
}: {
  items: {
    id: string;
    title: string;
    detail?: string;
    time?: string;
    complete?: boolean;
  }[];
}) {
  const { palette: p } = useTheme();
  return (
    <Stack gap={0}>
      {items.map((item, i) => (
        <HStack key={item.id} align="stretch" gap={12}>
          <Stack align="center" gap={0} style={{ width: 22 }}>
            <Box
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                borderWidth: 2,
                alignItems: "center",
                justifyContent: "center",
                borderColor: item.complete ? p.success : p.border,
                backgroundColor: item.complete ? p.success : p.surface,
              }}
            >
              {item.complete && (
                <Icon
                  name="check"
                  size={12}
                  strokeWidth={3}
                  color={onColor(p.success)}
                />
              )}
            </Box>
            {i < items.length - 1 && (
              <Box
                style={{
                  width: 2,
                  flex: 1,
                  backgroundColor: item.complete ? p.success : p.border,
                }}
              />
            )}
          </Stack>
          <Stack
            style={{ flex: 1, paddingBottom: i < items.length - 1 ? 20 : 0 }}
            gap={4}
          >
            <HStack justify="space-between">
              <Label style={{ flex: 1 }}>{item.title}</Label>
              {item.time && <Caption>{item.time}</Caption>}
            </HStack>
            {item.detail && <Caption>{item.detail}</Caption>}
          </Stack>
        </HStack>
      ))}
    </Stack>
  );
}
export const ActivityFeed = Timeline;
export type KeyValueListProps = {
  items: { id?: string; label: string; value: React.ReactNode }[];
  layout?: "inline" | "stacked";
  dividers?: boolean;
  testID?: string;
};
export function KeyValueList({
  items,
  layout = "inline",
  dividers = true,
  testID,
}: KeyValueListProps) {
  return (
    <Stack gap={8} testID={testID}>
      {items.map((v, i) => (
        <React.Fragment key={v.id ?? i}>
          <Stack
            gap={4}
            direction={layout === "inline" ? "row" : "column"}
            justify="space-between"
            align={layout === "inline" ? "flex-start" : "stretch"}
          >
            <Caption
              style={{ flex: layout === "inline" ? 1 : undefined, minWidth: 0 }}
            >
              {v.label}
            </Caption>
            <Box
              style={{
                flexShrink: 1,
                maxWidth: layout === "inline" ? "58%" : "100%",
                minWidth: 0,
              }}
            >
              {typeof v.value === "string" || typeof v.value === "number" ? (
                <NumericText
                  weight="600"
                  align={layout === "inline" ? "right" : "left"}
                >
                  {v.value}
                </NumericText>
              ) : (
                v.value
              )}
            </Box>
          </Stack>
          {dividers && i < items.length - 1 && <Divider />}
        </React.Fragment>
      ))}
    </Stack>
  );
}
export const DescriptionList = KeyValueList;
export type RatingDisplayProps = {
  value: number;
  max?: number;
  count?: number;
  precision?: number;
  showMax?: boolean;
  locale?: string;
  accessibilityLabel?: string;
};
export function RatingDisplay({
  value,
  max = 5,
  count,
  precision = 1,
  showMax = true,
  locale,
  accessibilityLabel,
}: RatingDisplayProps) {
  const { locale: themeLocale } = useTheme();
  const upper = Number.isFinite(max) && max > 0 ? max : 5;
  const digits = Number.isFinite(precision)
    ? Math.max(0, Math.min(3, Math.floor(precision)))
    : 1;
  const format = (v: number, fixed = false) => {
    const opts = fixed
      ? { minimumFractionDigits: digits, maximumFractionDigits: digits }
      : {};
    try {
      return new Intl.NumberFormat(locale ?? themeLocale, opts).format(v);
    } catch {
      return new Intl.NumberFormat(themeLocale, opts).format(v);
    }
  };
  const text =
    Number.isFinite(value) && value >= 0 && value <= upper
      ? format(value, true)
      : "—";
  const rating = showMax ? text + " / " + format(upper) : text;
  const reviews =
    typeof count === "number" && Number.isFinite(count) && count >= 0
      ? format(Math.floor(count))
      : undefined;
  return (
    <HStack
      gap={4}
      wrap="wrap"
      accessible
      accessibilityLabel={
        accessibilityLabel ??
        rating + (reviews !== undefined ? " (" + reviews + ")" : "")
      }
    >
      <Icon name="star" tone="warning" size={18} />
      <Label tabular>{rating}</Label>
      {reviews !== undefined && <Caption tabular>({reviews})</Caption>}
    </HStack>
  );
}
export function Carousel({
  children,
  pageWidth,
  onPageChange,
}: React.PropsWithChildren<{
  pageWidth: number;
  onPageChange?: (i: number) => void;
}>) {
  const width = Number.isFinite(pageWidth) ? Math.max(48, pageWidth) : 280;
  return (
    <ScrollView
      horizontal
      pagingEnabled
      snapToInterval={width}
      decelerationRate="fast"
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={(e) =>
        onPageChange?.(
          Math.max(
            0,
            Math.min(
              React.Children.count(children) - 1,
              Math.round(e.nativeEvent.contentOffset.x / width),
            ),
          ),
        )
      }
    >
      {React.Children.map(children, (c) => (
        <Box style={{ width }}>{c}</Box>
      ))}
    </ScrollView>
  );
}
export function CarouselPagination({
  count,
  index,
}: {
  count: number;
  index: number;
}) {
  const { palette } = useTheme();
  const total = Number.isFinite(count)
    ? Math.max(0, Math.min(10000, Math.floor(count)))
    : 0;
  const active = Number.isFinite(index)
    ? Math.max(0, Math.min(total - 1, Math.floor(index)))
    : 0;
  const start = Math.max(0, Math.min(active - 4, total - 9));
  return (
    <HStack
      justify="center"
      accessible
      accessibilityLabel={`Page ${total ? active + 1 : 0} of ${total}`}
    >
      {Array.from({ length: Math.min(9, total) }, (_, offset) => {
        const i = start + offset;
        return (
          <Box
            key={i}
            style={{
              width: i === active ? 18 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === active ? palette.primary : palette.border,
            }}
          />
        );
      })}
    </HStack>
  );
}
export function ImageGallery({
  images,
  onSelect,
}: {
  images: { id: string; source: ImageSourcePropType; label: string }[];
  onSelect?: (id: string) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <HStack>
        {images.map((i) => (
          <Pressable
            key={i.id}
            accessibilityRole="imagebutton"
            accessibilityLabel={i.label}
            onPress={() => onSelect?.(i.id)}
          >
            <Image
              source={i.source}
              style={{ height: 110, width: 110, borderRadius: 12 }}
              resizeMode="cover"
            />
          </Pressable>
        ))}
      </HStack>
    </ScrollView>
  );
}
export function ImageViewer({
  source,
  label,
}: {
  source: ImageSourcePropType;
  label: string;
}) {
  return (
    <Image
      source={source}
      accessibilityLabel={label}
      accessible
      resizeMode="contain"
      style={{ width: "100%", height: 300 }}
    />
  );
}
export const PhotoGallery = ImageGallery;
export const MediaPreview = ImageViewer;
export type LinearProgressProps = {
  /** Completion from 0 to 100. */
  value: number;
  /** Accessible name. */
  label?: string;
  tone?: Tone;
  size?: "small" | "medium" | "large";
};
export function LinearProgress({
  value,
  label = "Progress",
  tone,
  size = "medium",
}: LinearProgressProps) {
  const height = size === "small" ? 4 : size === "large" ? 10 : 6;
  const { palette: p } = useTheme();
  const v = Number.isFinite(value) ? clamp(value, 0, 100) : 0;
  const reduced = useReducedMotion();
  const animated = React.useRef(new Animated.Value(v)).current;
  React.useEffect(() => {
    if (reduced) {
      animated.setValue(v);
      return;
    }
    const transition = Animated.timing(animated, {
      toValue: v,
      duration: primitive.motion.normal,
      easing: motionEasing,
      useNativeDriver: false,
    });
    transition.start();
    return () => transition.stop();
  }, [v, reduced, animated]);
  return (
    <Box
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: v }}
      style={{
        height,
        borderRadius: height / 2,
        backgroundColor: mixColor(p.surface, p.text, 0.12),
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          height,
          width: animated.interpolate({
            inputRange: [0, 100],
            outputRange: ["0%", "100%"],
            extrapolate: "clamp",
          }),
          backgroundColor: tone ? toneColor(p, tone) : p.primary,
          borderRadius: height / 2,
        }}
      />
    </Box>
  );
}
export function ProgressCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <Surface>
      <Stack>
        <HStack justify="space-between">
          <Label>{title}</Label>
          <Text tabular>
            {Math.round(Number.isFinite(value) ? clamp(value, 0, 100) : 0)}%
          </Text>
        </HStack>
        <LinearProgress value={value} />
      </Stack>
    </Surface>
  );
}
export type LoaderProps = {
  /** Announced while loading; hide it visually with showLabel. */
  label?: string;
  size?: "small" | "large";
  showLabel?: boolean;
  /** Spinner color; defaults to the primary color. */
  color?: string;
};
export function Loader({
  label = "Loading",
  size = "small",
  showLabel = true,
  color,
}: LoaderProps) {
  const { palette, reducedMotion } = useTheme();
  return (
    <HStack
      justify="center"
      accessible
      accessibilityLabel={label}
      accessibilityLiveRegion="polite"
    >
      {reducedMotion ? (
        <Box
          width={12}
          height={12}
          radius={6}
          style={{ backgroundColor: color ?? palette.primary }}
        />
      ) : (
        <NativeIndicator
          size={size}
          color={color ?? palette.primary}
          aria-hidden
        />
      )}
      {showLabel && <Caption>{label}</Caption>}
    </HStack>
  );
}
const toneIcons: Record<Tone, IconName> = {
  neutral: "info",
  info: "info",
  success: "check",
  warning: "alert",
  error: "alert",
};
export const ActivityIndicator = Loader;
export function InlineAlert({
  title,
  message,
  tone = "info",
  onDismiss,
}: {
  title?: string;
  message: string;
  tone?: Tone;
  onDismiss?: () => void;
}) {
  const { palette } = useTheme();
  return (
    <Surface
      glass={false}
      radius={primitive.radius.md}
      padding={primitive.spacing.md}
      style={{
        backgroundColor: toneSurface(palette, tone),
        borderColor: mixColor(palette.surface, toneColor(palette, tone), 0.25),
      }}
    >
      <HStack align="flex-start">
        <Box style={{ paddingTop: 2 }}>
          <Icon name={toneIcons[tone]} tone={tone} size={20} />
        </Box>
        <Stack style={{ flex: 1 }} gap={4}>
          {title && <Label>{title}</Label>}
          <Text variant="small" accessibilityLiveRegion="polite">
            {message}
          </Text>
        </Stack>
        {onDismiss && (
          <IconButton
            label="Dismiss"
            icon={<Icon name="x" size={18} />}
            onPress={onDismiss}
          />
        )}
      </HStack>
    </Surface>
  );
}
export function Banner({
  actionLabel,
  onAction,
  ...props
}: React.ComponentProps<typeof InlineAlert> & {
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Stack gap={4}>
      <InlineAlert {...props} />
      {actionLabel && onAction && (
        <Button variant="secondary" label={actionLabel} onPress={onAction} />
      )}
    </Stack>
  );
}
export function Notification({
  timestamp,
  unread = false,
  ...props
}: React.ComponentProps<typeof InlineAlert> & {
  timestamp?: string;
  unread?: boolean;
}) {
  return (
    <Stack gap={4}>
      <InlineAlert {...props} />
      <HStack>
        {unread && <StatusIndicator label="Unread" tone="info" />}
        {timestamp && <Caption>{timestamp}</Caption>}
      </HStack>
    </Stack>
  );
}
export function Toast({
  message,
  onDismiss,
  duration = 3500,
  tone = "info",
}: {
  message: string;
  onDismiss: () => void;
  duration?: number;
  tone?: Tone;
}) {
  React.useEffect(() => {
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [duration, onDismiss, message]);
  return <InlineAlert message={message} tone={tone} onDismiss={onDismiss} />;
}
export function Snackbar({
  message,
  actionLabel,
  onAction,
  onDismiss,
}: {
  message: string;
  actionLabel: string;
  onAction: () => void;
  onDismiss?: () => void;
}) {
  return (
    <Surface
      elevated
      radius={primitive.radius.md}
      padding={primitive.spacing.md}
    >
      <HStack>
        <Text variant="small" style={{ flex: 1 }}>
          {message}
        </Text>
        <Button label={actionLabel} onPress={onAction} variant="ghost" />
        {onDismiss && (
          <IconButton
            label="Dismiss"
            icon={<Icon name="x" size={18} />}
            onPress={onDismiss}
          />
        )}
      </HStack>
    </Surface>
  );
}
export function StatusIndicator({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: Tone;
}) {
  const { palette } = useTheme();
  return (
    <HStack gap={6}>
      <Box
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: toneColor(palette, tone),
        }}
      />
      <Caption>{label}</Caption>
    </HStack>
  );
}
export type SkeletonProps = React.PropsWithChildren<{
  height?: number;
  width?: number | `${number}%`;
  loading?: boolean;
  radius?: number;
  /** Retain the layout space after loading completes when no children are supplied. */
  reserveSpace?: boolean;
  accessibilityLabel?: string;
  testID?: string;
}>;
export function Skeleton({
  height = 18,
  width = "100%",
  loading = true,
  radius = 8,
  reserveSpace = false,
  accessibilityLabel,
  testID,
  children,
}: SkeletonProps) {
  const { palette, locale } = useTheme();
  const reveal = useMotionNumber(loading ? 0 : 1, primitive.motion.normal);
  const h = Number.isFinite(height) ? Math.max(0, height) : 18;
  const w =
    typeof width === "number"
      ? Number.isFinite(width)
        ? Math.max(0, width)
        : "100%"
      : /^\d+(?:\.\d+)?%$/.test(width)
        ? width
        : "100%";
  const r = Number.isFinite(radius) ? Math.max(0, radius) : 8;
  const placeholder = {
    height: h,
    width: w as number | `${number}%`,
    borderRadius: r,
    backgroundColor: palette.muted,
  };
  const busyLabel =
    accessibilityLabel ?? (locale === "hi-IN" ? "लोड हो रहा है" : "Loading");
  if (children === undefined)
    return loading ? (
      <Box
        testID={testID}
        accessible={!!accessibilityLabel}
        accessibilityLabel={busyLabel}
        accessibilityState={{ busy: true }}
        aria-hidden={!accessibilityLabel}
        style={placeholder}
      />
    ) : reserveSpace ? (
      <Box
        testID={testID}
        style={{ height: h, width: placeholder.width }}
        aria-hidden
      />
    ) : null;
  return (
    <View
      testID={testID}
      accessibilityState={{ busy: loading }}
      aria-busy={loading}
      accessibilityLabel={loading ? busyLabel : undefined}
      style={{ minHeight: h, width: placeholder.width }}
    >
      {!loading && (
        <Animated.View style={{ opacity: reveal }}>{children}</Animated.View>
      )}
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        aria-hidden
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: r,
            backgroundColor: palette.muted,
            opacity: reveal.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0],
            }),
          },
        ]}
      />
    </View>
  );
}
export type StateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: Tone;
  /** Overrides the icon chosen from the tone. */
  icon?: IconName;
};
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  tone,
  icon,
}: StateProps) {
  const { palette } = useTheme();
  return (
    <Surface>
      <Stack align="center" gap={12} style={{ paddingVertical: 16 }}>
        <Box
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: toneSurface(palette, tone),
          }}
        >
          <Icon
            name={icon ?? toneIcons[tone ?? "neutral"]}
            tone={tone}
            size={28}
          />
        </Box>
        <Heading variant="title" style={{ textAlign: "center" }}>
          {title}
        </Heading>
        {description && (
          <Text muted style={{ textAlign: "center" }}>
            {description}
          </Text>
        )}
        {actionLabel && onAction && (
          <Button label={actionLabel} onPress={onAction} />
        )}
      </Stack>
    </Surface>
  );
}
export function ErrorState(p: StateProps) {
  return <EmptyState tone="error" {...p} />;
}
export function SuccessState(p: StateProps) {
  return <EmptyState tone="success" {...p} />;
}
export function WarningState(p: StateProps) {
  return <EmptyState tone="warning" {...p} />;
}
export function OfflineState(p: StateProps) {
  return <WarningState icon="wifi-off" {...p} />;
}
export function RetryState({ actionLabel = "Retry", ...props }: StateProps) {
  return <ErrorState actionLabel={actionLabel} {...props} />;
}
export function PermissionState({
  actionLabel = "Open settings",
  ...props
}: StateProps) {
  return <WarningState actionLabel={actionLabel} {...props} />;
}
export function MaintenanceState({
  actionLabel = "Check again",
  ...props
}: StateProps) {
  return <WarningState actionLabel={actionLabel} {...props} />;
}
export function UpdateAvailableState({
  actionLabel = "Update now",
  ...props
}: StateProps) {
  return <EmptyState tone="info" actionLabel={actionLabel} {...props} />;
}
export function NetworkStatus({ online }: { online: boolean }) {
  return (
    <StatusIndicator
      label={online ? "Online" : "Offline"}
      tone={online ? "success" : "warning"}
    />
  );
}
export function PullToRefresh({
  refreshing,
  onRefresh,
  children,
}: React.PropsWithChildren<{ refreshing: boolean; onRefresh: () => void }>) {
  const { palette } = useTheme();
  const requested = React.useRef(false);
  const wasRefreshing = React.useRef(refreshing);
  React.useEffect(() => {
    if (refreshing) wasRefreshing.current = true;
    if (!refreshing && wasRefreshing.current) {
      wasRefreshing.current = false;
      requested.current = false;
    }
  }, [refreshing]);
  const handleRefresh = React.useCallback(() => {
    if (refreshing || requested.current) return;
    requested.current = true;
    onRefresh();
  }, [onRefresh, refreshing]);
  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={palette.primary}
          colors={[palette.primary]}
          progressBackgroundColor={palette.surface}
        />
      }
    >
      {children}
    </ScrollView>
  );
}
export function InfiniteScroll<T>({
  loading,
  onLoadMore,
  ...props
}: FlatListProps<T> & { loading: boolean; onLoadMore: () => void }) {
  return (
    <FlatList
      {...props}
      onEndReached={() => {
        if (!loading) onLoadMore();
      }}
      ListFooterComponent={loading ? <Loader /> : null}
    />
  );
}
export class ErrorBoundary extends React.Component<
  React.PropsWithChildren<{
    fallback?: React.ReactNode;
    onError?: (error: Error) => void;
  }>,
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    this.props.onError?.(error);
  }
  render() {
    return this.state.failed
      ? (this.props.fallback ?? (
          <ErrorState
            title="Something went wrong"
            actionLabel="Try again"
            onAction={() => this.setState({ failed: false })}
          />
        ))
      : this.props.children;
  }
}
export function MobileDataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <ScrollView horizontal>
      <Stack>
        <HStack>
          {columns.map((c, i) => (
            <Box key={i} style={{ width: 130 }}>
              <Label>{c}</Label>
            </Box>
          ))}
        </HStack>
        <Divider />
        {rows.map((row, i) => (
          <React.Fragment key={i}>
            <HStack>
              {row.map((v, j) => (
                <Box key={j} style={{ width: 130 }}>
                  <Text>{v}</Text>
                </Box>
              ))}
            </HStack>
            <Divider />
          </React.Fragment>
        ))}
      </Stack>
    </ScrollView>
  );
}
export function MobileDataCard({
  title,
  items,
}: {
  title: string;
  items: React.ComponentProps<typeof KeyValueList>["items"];
}) {
  return (
    <InformationCard title={title}>
      <KeyValueList items={items} />
    </InformationCard>
  );
}
export const SwipeableCarousel = Carousel;
