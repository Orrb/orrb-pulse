import React from "react";
import { ScrollView, type ViewProps } from "react-native";
import Svg, { Path } from "react-native-svg";
import { MotionCollapse, MotionPressable } from "../motion";
import { PulseThemeProvider, useTheme, useControlledState } from "../theme";
import { primitive } from "@orrb/pulse-designkit";
import {
  Box,
  Stack,
  HStack,
  Text,
  Label,
  Caption,
  Surface,
  type TextProps,
  type LayoutProps,
} from "./foundations";
import { Button, CopyButton, type ButtonProps } from "./actions";
import {
  TextInput,
  SearchInput,
  AutoComplete,
  RadioButton,
  Slider,
  Counter,
  PhoneNumberInput,
  type TextInputProps,
  type Option,
} from "./inputs";
import { Select, BottomSheet, Modal, type OverlayProps } from "./overlays";
import { LinearProgress, Badge, Avatar, type BadgeColor } from "./display";
import { Icon } from "./icons";

export function ThemeProvider({
  mode,
  ...props
}: React.ComponentProps<typeof PulseThemeProvider> & {
  mode?: "light" | "dark" | "system";
}) {
  return <PulseThemeProvider colorMode={mode} {...props} />;
}
export const PulseNativeThemeProvider = ThemeProvider;
export function CssBaseline({ children, style, ...props }: ViewProps) {
  const { palette } = useTheme();
  return (
    <Box {...props} style={[{ backgroundColor: palette.background }, style]}>
      {children}
    </Box>
  );
}
export const CustomStyleWrapper = Box;
export const Region = Box;
export const Typography = Text;
export const FormLabel = Label;
export const Radio = RadioButton;
export const PhoneNumber = PhoneNumberInput;
export const Search = SearchInput;
export function Highlighter({
  text,
  query,
  caseSensitive = false,
  ...props
}: TextProps & { text: string; query: string; caseSensitive?: boolean }) {
  const { palette } = useTheme();
  const hay = caseSensitive ? text : text.toLowerCase();
  const needle = caseSensitive ? query : query.toLowerCase();
  if (!needle) return <Text {...props}>{text}</Text>;
  const parts: React.ReactNode[] = [];
  let start = 0;
  let found = hay.indexOf(needle, start);
  while (found !== -1) {
    parts.push(
      text.slice(start, found),
      <Text
        key={found}
        color={palette.onPrimary}
        style={{ backgroundColor: palette.primary }}
      >
        {text.slice(found, found + needle.length)}
      </Text>,
    );
    start = found + needle.length;
    found = hay.indexOf(needle, start);
  }
  parts.push(text.slice(start));
  return <Text {...props}>{parts}</Text>;
}
export const TallyCounter = Counter;
export const Progressbar = LinearProgress;
export function TextField({
  helperText,
  onChangeText,
  onValueChange,
  ...props
}: TextInputProps & {
  helperText?: string;
  onValueChange?: (value: string) => void;
}) {
  return (
    <TextInput
      {...props}
      helper={props.helper ?? helperText}
      onChangeText={onChangeText ?? onValueChange}
    />
  );
}
export const Textbox = TextField;
export function FormControl({
  label,
  required,
  error,
  helperText,
  children,
  ...props
}: LayoutProps & {
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
}) {
  return (
    <Stack gap={6} {...props}>
      {label && (
        <Label>
          {label}
          {required ? " *" : ""}
        </Label>
      )}
      {children}
      {(error || helperText) && (
        <Text
          tone={error ? "error" : "neutral"}
          variant="caption"
          accessibilityLiveRegion={error ? "polite" : "none"}
        >
          {error ?? helperText}
        </Text>
      )}
    </Stack>
  );
}
export const WrapperLabel = FormControl;
export function FormControlLabel({
  label,
  control,
  labelPlacement = "end",
  description,
}: {
  label: string;
  control: React.ReactNode;
  labelPlacement?: "start" | "end";
  description?: string;
}) {
  return (
    <HStack align="center">
      {labelPlacement === "end" && control}
      <Stack gap={2} style={{ flex: 1 }}>
        <Label>{label}</Label>
        {description && <Caption>{description}</Caption>}
      </Stack>
      {labelPlacement === "start" && control}
    </HStack>
  );
}
export function Arrow({
  direction = "right",
  variant = "medium",
  type = "straight",
  endPoints = "triangle",
  curved = false,
  width,
  height = 24,
  color,
}: {
  direction?: "left" | "right" | "double";
  variant?: "small" | "medium" | "large";
  type?: "straight" | "dashed";
  endPoints?: "defaultLine" | "triangle";
  curved?: boolean;
  width?: number;
  height?: number;
  color?: string;
}) {
  const { palette } = useTheme();
  const w =
    width ?? (variant === "small" ? 32 : variant === "large" ? 100 : 64);
  const c = color ?? palette.secondary;
  return (
    <Svg
      width={w}
      height={height}
      viewBox="0 0 100 24"
      accessibilityLabel={direction + " arrow"}
    >
      <Path
        d={curved ? "M 6 15 Q 50 -6 94 15" : "M 6 12 L 94 12"}
        stroke={c}
        strokeWidth={2}
        strokeDasharray={type === "dashed" ? "5 4" : undefined}
        fill="none"
      />
      {direction !== "left" && (
        <Path
          d={
            endPoints === "triangle"
              ? "M 84 6 L 94 12 L 84 18 Z"
              : "M 84 6 L 94 12 L 84 18"
          }
          stroke={c}
          fill={endPoints === "triangle" ? c : "none"}
          strokeWidth={2}
        />
      )}
      {direction !== "right" && (
        <Path
          d="M 16 6 L 6 12 L 16 18"
          stroke={c}
          fill="none"
          strokeWidth={2}
        />
      )}
    </Svg>
  );
}
export function ExpandCollapse({
  open,
  defaultOpen = false,
  label = "Details",
  onChange,
  onClick,
  children,
}: React.PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  label?: string;
  onChange?: (value: boolean) => void;
  onClick?: () => void;
}>) {
  const [expanded, set] = useControlledState(open, defaultOpen, onChange);
  return (
    <Stack gap={4}>
      <Button
        variant="ghost"
        label={label}
        contentAlign="between"
        endIcon={<Icon name={expanded ? "minus" : "plus"} size={18} muted />}
        accessibilityState={{ expanded }}
        onPress={() => {
          set(!expanded);
          onClick?.();
        }}
      />
      <MotionCollapse open={expanded}>{children}</MotionCollapse>
    </Stack>
  );
}
export function InlineEdit({
  value,
  defaultValue = "",
  isEditing,
  placeholder = "Edit value",
  helperText,
  disabled,
  onChange,
  onSave,
  onCancel,
}: {
  value?: string;
  defaultValue?: string;
  isEditing?: boolean;
  placeholder?: string;
  helperText?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onSave?: (value: string) => void;
  onCancel?: () => void;
}) {
  const [current, setCurrent] = useControlledState(
    value,
    defaultValue,
    onChange,
  );
  const [edit, setEdit] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const editing = isEditing ?? edit;
  const save = () => {
    setCurrent(draft);
    onSave?.(draft);
    setEdit(false);
  };
  return (
    <Surface padding={12}>
      <HStack>
        <Box style={{ flex: 1 }}>
          {editing ? (
            <TextInput
              value={draft}
              onChangeText={setDraft}
              helper={helperText}
              placeholder={placeholder}
              onSubmitEditing={save}
            />
          ) : (
            <Text>{current || placeholder}</Text>
          )}
        </Box>
        {editing ? (
          <Button label="Save" onPress={save} />
        ) : (
          <Button
            label="Edit"
            disabled={disabled}
            variant="outline"
            onPress={() => {
              setDraft(current);
              setEdit(true);
            }}
          />
        )}
      </HStack>
      <MotionCollapse open={editing}>
        <Button
          label="Cancel"
          variant="ghost"
          onPress={() => {
            setDraft(current);
            setEdit(false);
            onCancel?.();
          }}
        />
      </MotionCollapse>
    </Surface>
  );
}
export type MenuOption = Option & {
  description?: string;
  chipLabel?: string;
  avatarUrl?: string;
  chipColor?: BadgeColor;
  children?: MenuOption[];
  onPress?: () => void;
};
export type MenuGroup = {
  title: string;
  value?: string;
  metadata?: string;
  description?: string;
  expanded?: boolean;
  options: (MenuOption | MenuGroup)[];
};
export function MenuItem({
  label,
  description,
  disabled,
  selected = false,
  onPress,
  chipLabel,
  avatarUrl,
  chipColor,
}: MenuOption & { selected?: boolean }) {
  const { palette } = useTheme();
  return (
    <MotionPressable
      accessibilityRole="menuitem"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={{
        minHeight: 48,
        padding: 10,
        borderRadius: 10,
        backgroundColor: selected ? palette.muted : "transparent",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <HStack>
        {avatarUrl && <Avatar name={label} src={avatarUrl} size={32} />}
        <Stack style={{ flex: 1 }} gap={3}>
          <Text weight={selected ? "600" : "400"}>{label}</Text>
          {description && <Caption>{description}</Caption>}
        </Stack>
        {chipLabel && <Badge label={chipLabel} color={chipColor} />}
        {selected && <Icon name="check" size={18} color={palette.primary} />}
      </HStack>
    </MotionPressable>
  );
}
export function AdaptiveMenu({
  options = [],
  groups = [],
  variant = "default",
  value,
  defaultValue = [],
  multiple = false,
  searchable = false,
  enableSearch,
  enableCheckbox,
  enableSelectAll = false,
  noOptionsText = "No matching options",
  onChange,
  onSelect,
  disabled = false,
}: {
  options?: (MenuOption | MenuGroup)[];
  groups?: MenuGroup[];
  variant?: "default" | "accordion" | "group" | "multilevel" | "country-select";
  value?: string | string[];
  defaultValue?: string | string[];
  multiple?: boolean;
  searchable?: boolean;
  enableSearch?: boolean;
  enableCheckbox?: boolean;
  enableSelectAll?: boolean;
  noOptionsText?: string;
  onChange?: (value: string | string[]) => void;
  onSelect?: (option: MenuOption) => void;
  disabled?: boolean;
}) {
  const [selected, set] = useControlledState(value, defaultValue, onChange);
  const [query, setQuery] = React.useState("");
  const chosen = Array.isArray(selected) ? selected : [selected];
  const multi = enableCheckbox ?? multiple;
  const normalize = (entry: MenuOption | MenuGroup): MenuOption =>
    "options" in entry
      ? {
          label: entry.title,
          value: entry.value ?? entry.title,
          description: entry.description ?? entry.metadata,
          children: entry.options.map(normalize),
        }
      : entry;
  const leaves = (entries: MenuOption[]): MenuOption[] =>
    entries.flatMap((o) => (o.children?.length ? leaves(o.children) : [o]));
  const matches = (o: MenuOption): boolean =>
    !query ||
    (o.label + " " + (o.description ?? ""))
      .toLowerCase()
      .includes(query.toLowerCase()) ||
    !!o.children?.some(matches);
  const all = [...options.map(normalize), ...groups.map(normalize)];
  const available = leaves(all)
    .filter((o) => matches(o) && !o.disabled)
    .map((o) => o.value);
  const allSelected =
    available.length > 0 && available.every((x) => chosen.includes(x));
  const choose = (o: MenuOption) => {
    set(
      multi
        ? chosen.includes(o.value)
          ? chosen.filter((x) => x !== o.value)
          : [...chosen, o.value]
        : o.value,
    );
    o.onPress?.();
    onSelect?.(o);
  };
  const render = (items: MenuOption[]): React.ReactNode =>
    items.filter(matches).map((o) =>
      o.children?.length ? (
        variant === "group" ? (
          <Stack key={o.value} gap={4}>
            <Label>{o.label}</Label>
            {o.description && <Caption>{o.description}</Caption>}
            {render(o.children)}
          </Stack>
        ) : (
          <ExpandCollapse
            key={o.value + ":" + !!query}
            label={o.label}
            defaultOpen={!!query || variant === "multilevel"}
          >
            {render(o.children)}
          </ExpandCollapse>
        )
      ) : (
        <MenuItem
          key={o.value}
          {...o}
          disabled={disabled || o.disabled}
          selected={chosen.includes(o.value)}
          onPress={() => choose(o)}
        />
      ),
    );
  return (
    <Surface padding={8}>
      <Stack gap={6}>
        {((enableSearch ?? searchable) || variant === "country-select") && (
          <SearchInput
            label="Search options"
            value={query}
            onChangeText={setQuery}
            editable={!disabled}
          />
        )}
        {multi && enableSelectAll && (
          <Button
            variant="outline"
            label={
              allSelected
                ? "Clear visible selections"
                : "Select all visible options"
            }
            disabled={disabled || !available.length}
            onPress={() =>
              set(
                allSelected
                  ? chosen.filter((x) => !available.includes(x))
                  : [...new Set([...chosen, ...available])],
              )
            }
          />
        )}
        {render(all)}
        {!all.some(matches) && <Caption>{noOptionsText}</Caption>}
      </Stack>
    </Surface>
  );
}
export const Menu = AdaptiveMenu;
export function Tab({
  label,
  selected = false,
  disabled,
  onPress,
}: {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
}) {
  return (
    <Button
      variant={selected ? "primary" : "ghost"}
      label={label}
      disabled={disabled}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      onPress={onPress}
    />
  );
}
export function CustomTabPanel({
  value,
  index,
  children,
}: React.PropsWithChildren<{
  value: string | number;
  index: string | number;
}>) {
  return <MotionCollapse open={value === index}>{children}</MotionCollapse>;
}
export function Breadcrumbs({
  items,
  maxItems = 4,
  onSelect,
}: {
  items: { id: string; label: string }[];
  maxItems?: number;
  onSelect?: (id: string) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <HStack gap={3}>
        {items
          .slice(
            -Math.max(1, Number.isFinite(maxItems) ? Math.floor(maxItems) : 4),
          )
          .map((item, i, a) => (
            <React.Fragment key={item.id}>
              {i > 0 && (
                <Icon name="chevron-right" size={14} muted mirror="auto" />
              )}
              <Button
                variant="ghost"
                label={item.label}
                disabled={i === a.length - 1 || !onSelect}
                onPress={() => onSelect?.(item.id)}
              />
            </React.Fragment>
          ))}
      </HStack>
    </ScrollView>
  );
}
export function LinearProgressWithLabel({
  value,
  label = "Progress",
  showValue = true,
}: {
  value: number;
  label?: string;
  showValue?: boolean;
}) {
  return (
    <Stack gap={8}>
      <HStack justify="space-between">
        <Label>{label}</Label>
        {showValue && (
          <Caption>
            {Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0))}%
          </Caption>
        )}
      </HStack>
      <LinearProgress value={value} label={label} />
    </Stack>
  );
}
export const SliderWithLabel = Slider;
export function Marker({
  label,
  selected = false,
  color,
}: {
  label?: string;
  selected?: boolean;
  color?: string;
}) {
  const { palette } = useTheme();
  return (
    <HStack gap={6}>
      <Box
        style={{
          width: 16,
          height: 16,
          borderRadius: 8,
          borderColor: color ?? palette.primary,
          borderWidth: 2,
          backgroundColor: selected
            ? (color ?? palette.primary)
            : palette.surface,
        }}
      />
      {label && <Label>{label}</Label>}
    </HStack>
  );
}
export function CodeSnippet({
  code,
  language = "tsx",
  editable = false,
  onChange,
}: {
  code: string;
  language?: string;
  editable?: boolean;
  onChange?: (value: string) => void;
}) {
  const { palette } = useTheme();
  return (
    <Surface padding={12}>
      <Stack>
        <HStack justify="space-between">
          <Caption>{language.toUpperCase()}</Caption>
          <CopyButton value={code} />
        </HStack>
        {editable ? (
          <TextInput
            multiline
            style={{ fontFamily: "monospace" }}
            value={code}
            onChangeText={onChange}
          />
        ) : (
          <Text selectable style={{ fontFamily: "monospace", lineHeight: 21 }}>
            {code
              .split(
                /("(?:\\.|[^"\\])*"|'[^']*'|\b(?:const|return|import|export|true|false)\b)/g,
              )
              .map((s, i) => (
                <Text key={i} color={i % 2 ? palette.info : palette.text}>
                  {s}
                </Text>
              ))}
          </Text>
        )}
      </Stack>
    </Surface>
  );
}
type ActionProps = {
  actionLabel?: string;
  actionDisabled?: boolean;
  onActionClick?: () => void;
  buttonProps?: ButtonProps;
};
export function SelectWithActionButton({
  actionLabel = "Add",
  actionDisabled,
  onActionClick,
  buttonProps,
  ...props
}: React.ComponentProps<typeof Select> & ActionProps) {
  return (
    <Stack>
      <Select {...props} />
      <Button
        label={actionLabel}
        variant="outline"
        {...buttonProps}
        disabled={actionDisabled || props.disabled}
        onPress={onActionClick ?? buttonProps?.onPress}
      />
    </Stack>
  );
}
export function AutoCompleteWithActionButton({
  actionLabel = "Add",
  actionDisabled,
  onActionClick,
  buttonProps,
  ...props
}: React.ComponentProps<typeof AutoComplete> & ActionProps) {
  return (
    <Stack>
      <AutoComplete {...props} />
      <Button
        label={actionLabel}
        variant="outline"
        {...buttonProps}
        disabled={actionDisabled}
        onPress={onActionClick ?? buttonProps?.onPress}
      />
    </Stack>
  );
}
type ColorFormat = "hex" | "rgb" | "hsb";
const hexPart = (n: number) =>
  Math.round(Math.max(0, Math.min(255, n)))
    .toString(16)
    .padStart(2, "0");
function channels(hex: string) {
  return /^#[\da-f]{6}([\da-f]{2})?$/i.test(hex)
    ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
    : [0, 0, 0];
}
function asHsb(hex: string) {
  const [r, g, b] = channels(hex).map((n) => n / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    delta = max - min;
  let hue =
    delta === 0
      ? 0
      : max === r
        ? ((g - b) / delta) % 6
        : max === g
          ? (b - r) / delta + 2
          : (r - g) / delta + 4;
  hue = (hue * 60 + 360) % 360;
  return [
    Math.round(hue),
    Math.round(max ? (delta / max) * 100 : 0),
    Math.round(max * 100),
  ];
}
function fromHsb(h: number, s: number, v: number) {
  const chroma = ((v / 100) * s) / 100,
    x = chroma * (1 - Math.abs(((h / 60) % 2) - 1)),
    m = v / 100 - chroma;
  const sector = Math.floor((h % 360) / 60);
  const rgb = [
    [chroma, x, 0],
    [x, chroma, 0],
    [0, chroma, x],
    [0, x, chroma],
    [x, 0, chroma],
    [chroma, 0, x],
  ][sector] ?? [0, 0, 0];
  return "#" + rgb.map((n) => hexPart((n + m) * 255)).join("");
}
export function ColorSelector({
  value,
  defaultValue = "#167A70",
  onChange,
  swatches = ["#167A70", "#194E8A", "#C77822", "#B5253D", "#111827", "#FFFFFF"],
  disabled = false,
  allowAlpha = false,
  format,
  defaultFormat = "hex",
  onFormatChange,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  swatches?: string[];
  disabled?: boolean;
  allowAlpha?: boolean;
  format?: ColorFormat;
  defaultFormat?: ColorFormat;
  onFormatChange?: (format: ColorFormat) => void;
}) {
  const [color, set] = useControlledState(value, defaultValue, onChange);
  const [model, setModel] = useControlledState(
    format,
    defaultFormat,
    onFormatChange,
  );
  const [draft, setDraft] = React.useState(color);
  const { palette } = useTheme();
  const valid = (s: string) =>
    new RegExp(
      allowAlpha ? "^#[0-9a-f]{6}([0-9a-f]{2})?$" : "^#[0-9a-f]{6}$",
      "i",
    ).test(s);
  React.useEffect(() => setDraft(color), [color]);
  const tuple = model === "rgb" ? channels(color) : asHsb(color);
  const names =
    model === "rgb"
      ? ["Red", "Green", "Blue"]
      : ["Hue", "Saturation", "Brightness"];
  const maxima = model === "rgb" ? [255, 255, 255] : [360, 100, 100];
  const alpha =
    allowAlpha && color.length === 9
      ? Math.round((parseInt(color.slice(7, 9), 16) / 255) * 100)
      : 100;
  const changeChannel = (index: number, next: number) => {
    const result = tuple.map((n, i) => (i === index ? next : n));
    const rgb =
      model === "rgb"
        ? "#" + result.map(hexPart).join("")
        : fromHsb(result[0]!, result[1]!, result[2]!);
    set(rgb + (allowAlpha && alpha < 100 ? hexPart((alpha / 100) * 255) : ""));
  };
  return (
    <Stack>
      <HStack style={{ flexWrap: "wrap" }}>
        {swatches.map((s) => (
          <MotionPressable
            key={s}
            accessibilityLabel={s}
            accessibilityRole="radio"
            accessibilityState={{ checked: color === s, disabled }}
            disabled={disabled || !valid(s)}
            onPress={() => set(s)}
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: valid(s) ? s : palette.muted,
              borderWidth: color === s ? 3 : 1,
              borderColor: palette.border,
            }}
          />
        ))}
      </HStack>
      <Select
        label="Colour format"
        disabled={disabled}
        options={[
          { label: "Hex", value: "hex" },
          { label: "RGB", value: "rgb" },
          { label: "HSB", value: "hsb" },
        ]}
        value={model}
        onChange={(v) => setModel(v as ColorFormat)}
      />
      {model === "hex" ? (
        <TextField
          label="Hex colour"
          value={draft}
          disabled={disabled}
          error={valid(draft) ? undefined : "Enter a valid hex colour"}
          onChangeText={(s) => {
            setDraft(s);
            if (valid(s)) set(s);
          }}
        />
      ) : (
        <Stack gap={10}>
          {tuple.map((n, i) => (
            <Slider
              key={names[i]}
              value={n}
              min={0}
              max={maxima[i]}
              disabled={disabled}
              onChange={(v) => changeChannel(i, v)}
              label={names[i]}
            />
          ))}
        </Stack>
      )}
      {allowAlpha && (
        <Slider
          value={alpha}
          min={0}
          max={100}
          disabled={disabled}
          formatValue={(v) => v + "%"}
          onChange={(v) => set(color.slice(0, 7) + hexPart((v / 100) * 255))}
          label="Opacity"
        />
      )}
      <Surface
        padding={12}
        style={{
          backgroundColor: valid(color) ? color : palette.muted,
          minHeight: 48,
        }}
        accessibilityRole="image"
        accessibilityLabel={"Selected colour " + color}
      />
    </Stack>
  );
}
export function ZoomControl({
  value,
  defaultValue = 100,
  min = 50,
  max = 200,
  step = 25,
  onChange,
  onFit,
}: {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  onFit?: () => void;
}) {
  const [zoom, set] = useControlledState(value, defaultValue, onChange);
  return (
    <Stack gap={4}>
      <Counter
        value={zoom}
        min={min}
        max={max}
        step={step}
        label="Zoom percent"
        onChange={set}
      />
      <HStack>
        <Button
          variant="outline"
          label="Reset"
          onPress={() => set(Math.min(max, Math.max(min, 100)))}
        />
        {onFit && <Button variant="outline" label="Fit" onPress={onFit} />}
      </HStack>
    </Stack>
  );
}
export function ZoomSelect({
  value,
  onChange,
  options = [50, 75, 100, 125, 150, 200],
}: {
  value: number;
  onChange: (value: number) => void;
  options?: number[];
}) {
  return (
    <Select
      label="Zoom"
      options={options.map((n) => ({ value: String(n), label: n + "%" }))}
      value={String(value)}
      onChange={(v) => onChange(Number(v))}
    />
  );
}
export function CanvasActions({
  zoom,
  onZoomChange,
  onSearch,
  onFullscreen,
}: {
  zoom?: number;
  onZoomChange?: (value: number) => void;
  onSearch?: (query: string) => void;
  onFullscreen?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <ZoomControl value={zoom} onChange={onZoomChange} />
        {onSearch && (
          <SearchInput label="Find on canvas" onChangeText={onSearch} />
        )}
        {onFullscreen && (
          <Button
            variant="outline"
            label="Full screen"
            onPress={onFullscreen}
          />
        )}
      </Stack>
    </Surface>
  );
}
export function Popper(props: OverlayProps) {
  return <BottomSheet {...props} />;
}
export const ModalFloatingPanel = Popper;
export const Drawer = Popper;
export function FullscreenWidgetView(props: OverlayProps) {
  return <Modal {...props} fullScreen />;
}
export function StyledButtonGroup({
  children,
  vertical = false,
}: React.PropsWithChildren<{ vertical?: boolean }>) {
  return (
    <Box
      direction={vertical ? "column" : "row"}
      gap={primitive.spacing.sm}
      style={{ flexWrap: "wrap" }}
    >
      {children}
    </Box>
  );
}
