import React from "react";
import { Platform } from "react-native";
import { MotionPressable as Pressable } from "../motion";
import NativeDateTimePicker from "@react-native-community/datetimepicker";
import { formatDate } from "@orrb/pulse-designkit";
import { useTheme } from "../theme";
import {
  Stack,
  HStack,
  Text,
  Label,
  Surface,
  Grid,
  Caption,
} from "./foundations";
import { Button, IconButton, ToggleButton } from "./actions";
import { Icon } from "./icons";
import { TextInput, Counter } from "./inputs";
import { BottomSheet } from "./overlays";
export type DatePickerProps = {
  value: Date;
  onChange: (date: Date) => void;
  label?: string;
  min?: Date;
  max?: Date;
  locale?: string;
  mode?: "date" | "time";
};
function dateInput(d: Date) {
  return [
    d.getFullYear(),
    ("0" + (d.getMonth() + 1)).slice(-2),
    ("0" + d.getDate()).slice(-2),
  ].join("-");
}
export function DatePicker({
  value,
  onChange,
  label = "Date",
  min,
  max,
  locale = "en-IN",
  mode = "date",
}: DatePickerProps) {
  const [open, set] = React.useState(false);
  const [nativeDraft, setNativeDraft] = React.useState(value);
  const time = new Intl.DateTimeFormat(locale, { timeStyle: "short" }).format(
    value,
  );
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState("");
  const show = () => {
    setNativeDraft(value);
    setDraft(
      mode === "date"
        ? dateInput(value)
        : `${("0" + value.getHours()).slice(-2)}:${("0" + value.getMinutes()).slice(-2)}`,
    );
    setError("");
    set(true);
  };
  return (
    <Stack gap={4}>
      <Label>{label}</Label>
      <Button
        variant="outline"
        size="lg"
        contentAlign="between"
        endIcon={
          <Icon name={mode === "date" ? "calendar" : "clock"} size={20} muted />
        }
        label={mode === "date" ? formatDate(value, locale) : time}
        onPress={show}
      />
      {open && Platform.OS === "android" && (
        <NativeDateTimePicker
          value={value}
          mode={mode}
          minimumDate={min}
          maximumDate={max}
          onChange={(e, d) => {
            set(false);
            if (e.type === "set" && d) onChange(d);
          }}
        />
      )}
      {Platform.OS !== "android" && (
        <BottomSheet
          title={label}
          open={open}
          onClose={() => set(false)}
          footer={
            <Button
              label="Done"
              onPress={() => {
                if (Platform.OS === "web") {
                  const parsed =
                    mode === "date"
                      ? new Date(draft + "T00:00:00")
                      : new Date(dateInput(value) + "T" + draft + ":00");
                  if (
                    Number.isNaN(parsed.getTime()) ||
                    (mode === "date"
                      ? !/^\d{4}-\d{2}-\d{2}$/.test(draft) ||
                        dateInput(parsed) !== draft
                      : !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft)) ||
                    (min && parsed < min) ||
                    (max && parsed > max)
                  ) {
                    setError("Enter a valid date or time in range.");
                    return;
                  }
                  onChange(parsed);
                } else {
                  onChange(nativeDraft);
                }
                set(false);
              }}
            />
          }
        >
          {Platform.OS === "web" ? (
            <TextInput
              label={mode === "date" ? "YYYY-MM-DD" : "HH:MM"}
              value={draft}
              onChangeText={setDraft}
              error={error}
            />
          ) : (
            <NativeDateTimePicker
              value={nativeDraft}
              minimumDate={min}
              maximumDate={max}
              mode={mode}
              display="spinner"
              onChange={(_, d) => {
                if (d) setNativeDraft(d);
              }}
            />
          )}
        </BottomSheet>
      )}
    </Stack>
  );
}
export function TimePicker(props: DatePickerProps) {
  return <DatePicker {...props} mode="time" label={props.label ?? "Time"} />;
}
export function DateTimePicker(props: DatePickerProps) {
  return (
    <Stack>
      <DatePicker {...props} />
      <TimePicker {...props} label="Time" />
    </Stack>
  );
}
export function DateRangePicker({
  start,
  end,
  onChange,
}: {
  start: Date;
  end: Date;
  onChange: (start: Date, end: Date) => void;
}) {
  return (
    <Stack>
      <DatePicker
        label="Start date"
        value={start}
        max={end}
        onChange={(v) => onChange(v, end)}
      />
      <DatePicker
        label="End date"
        value={end}
        min={start}
        onChange={(v) => onChange(start, v)}
      />
    </Stack>
  );
}
export function TimeRangePicker({
  start,
  end,
  onChange,
}: {
  start: Date;
  end: Date;
  onChange: (start: Date, end: Date) => void;
}) {
  return (
    <Stack>
      <TimePicker
        label="Start time"
        value={start}
        onChange={(v) => onChange(v, end)}
      />
      <TimePicker
        label="End time"
        value={end}
        onChange={(v) => onChange(start, v)}
      />
    </Stack>
  );
}
export function Calendar({
  value,
  onChange,
  locale = "en-IN",
}: {
  value: Date;
  onChange: (v: Date) => void;
  locale?: string;
}) {
  const [month, setMonth] = React.useState(
    new Date(value.getFullYear(), value.getMonth(), 1),
  );
  const { palette } = useTheme();
  React.useEffect(() => {
    if (Number.isFinite(value.getTime()))
      setMonth(new Date(value.getFullYear(), value.getMonth(), 1));
  }, [value.getFullYear(), value.getMonth()]);
  const count = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate(),
    offset = month.getDay();
  const move = (n: number) =>
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));
  return (
    <Surface>
      <Stack>
        <HStack justify="space-between">
          <IconButton
            label="Previous month"
            icon={<Icon name="chevron-left" size={20} mirror="auto" />}
            onPress={() => move(-1)}
          />
          <Label>
            {new Intl.DateTimeFormat(locale, {
              month: "long",
              year: "numeric",
            }).format(month)}
          </Label>
          <IconButton
            label="Next month"
            icon={<Icon name="chevron-right" size={20} mirror="auto" />}
            onPress={() => move(1)}
          />
        </HStack>
        <Grid columns={7} gap={2}>
          {Array.from({ length: 7 }, (_, i) => (
            <Caption key={i} style={{ textAlign: "center" }}>
              {new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
                new Date(2024, 0, 7 + i),
              )}
            </Caption>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <Text key={"blank" + i}> </Text>
          ))}
          {Array.from({ length: count }, (_, i) => {
            const d = new Date(month.getFullYear(), month.getMonth(), i + 1),
              selected = dateInput(d) === dateInput(value);
            return (
              <Pressable
                key={i + 1}
                accessibilityRole="button"
                accessibilityLabel={formatDate(d, locale)}
                accessibilityState={{ selected }}
                onPress={() => onChange(d)}
                style={{
                  minHeight: 48,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: selected ? palette.primary : "transparent",
                  borderRadius: 10,
                }}
              >
                <Text color={selected ? palette.onPrimary : palette.text}>
                  {i + 1}
                </Text>
              </Pressable>
            );
          })}
        </Grid>
      </Stack>
    </Surface>
  );
}
export const MonthView = Calendar;
function DayCell({
  label,
  detail,
  accessibilityLabel,
  selected,
  onPress,
}: {
  label: string;
  detail?: string;
  accessibilityLabel: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { palette } = useTheme();
  const color = selected ? palette.onPrimary : palette.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        flex: 1,
        minWidth: 0,
        minHeight: detail ? 64 : 48,
        gap: 2,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: selected ? palette.primary : palette.border,
        backgroundColor: selected ? palette.primary : palette.surface,
      }}
    >
      {detail && (
        <Caption
          color={selected ? palette.onPrimary : palette.secondary}
          numberOfLines={1}
        >
          {detail}
        </Caption>
      )}
      <Text
        variant={detail ? "body" : "caption"}
        weight="600"
        color={color}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function WeekdaySelector({
  value,
  onChange,
  locale = "en-IN",
}: {
  value: number[];
  onChange: (v: number[]) => void;
  locale?: string;
}) {
  return (
    <HStack gap={4}>
      {Array.from({ length: 7 }, (_, i) => {
        const day = new Intl.DateTimeFormat(locale, {
          weekday: "short",
        }).format(new Date(2024, 0, 7 + i));
        return (
          <DayCell
            key={i}
            label={day}
            accessibilityLabel={day}
            selected={value.includes(i)}
            onPress={() =>
              onChange(
                value.includes(i)
                  ? value.filter((v) => v !== i)
                  : [...value, i].sort(),
              )
            }
          />
        );
      })}
    </HStack>
  );
}
export const RecurrenceSelector = WeekdaySelector;
export function CalendarStrip({
  value,
  onChange,
  locale = "en-IN",
}: React.ComponentProps<typeof Calendar>) {
  const start = new Date(value);
  start.setDate(start.getDate() - start.getDay());
  return (
    <HStack gap={4}>
      {Array.from({ length: 7 }, (_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return (
          <DayCell
            key={i}
            label={String(d.getDate())}
            detail={new Intl.DateTimeFormat(locale, {
              weekday: "short",
            }).format(d)}
            accessibilityLabel={formatDate(d, locale)}
            selected={dateInput(d) === dateInput(value)}
            onPress={() => onChange(d)}
          />
        );
      })}
    </HStack>
  );
}
export const WeekView = CalendarStrip;
export function TimeSlotPicker({
  slots,
  value,
  onChange,
}: {
  slots: { label: string; value: string; disabled?: boolean }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <HStack style={{ flexWrap: "wrap" }}>
      {slots.map((s) => (
        <ToggleButton
          key={s.value}
          label={s.label}
          selected={s.value === value}
          disabled={s.disabled}
          onPress={() => onChange(s.value)}
        />
      ))}
    </HStack>
  );
}
export const AvailabilitySelector = TimeSlotPicker;
export function DurationPicker({
  minutes,
  onChange,
  min = 5,
  max = 240,
  step = 5,
}: {
  minutes: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <HStack>
      <Counter
        label="Minutes"
        value={minutes}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
      />
      <Caption>minutes</Caption>
    </HStack>
  );
}
export function Countdown({
  until,
  onComplete,
}: {
  until: Date;
  onComplete?: () => void;
}) {
  const [seconds, set] = React.useState(() =>
    Math.max(0, Math.ceil((until.getTime() - Date.now()) / 1000)),
  );
  React.useEffect(() => {
    const tick = () =>
      set(Math.max(0, Math.ceil((until.getTime() - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [until]);
  React.useEffect(() => {
    if (seconds === 0) onComplete?.();
  }, [seconds, onComplete]);
  return (
    <Text>
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
    </Text>
  );
}
