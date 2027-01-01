import React from "react";
import Svg, {
  Polyline,
  Rect,
  Circle,
  Path,
  Line as SVGLine,
} from "react-native-svg";
import {
  Box,
  Stack,
  HStack,
  Text,
  Caption,
  Surface,
  useTheme,
} from "@orrb/pulse";
import { clamp } from "@orrb/pulse-designkit";
export type SeriesPoint = { label: string; value: number };
const finite = (value: number) => (Number.isFinite(value) ? value : 0);
const extent = (data: SeriesPoint[]) =>
  data.reduce(
    ([min, max], d) =>
      [Math.min(min, finite(d.value)), Math.max(max, finite(d.value))] as [
        number,
        number,
      ],
    [0, 1] as [number, number],
  );
const W = 320,
  H = 144,
  P = 12;
function coords(data: SeriesPoint[]) {
  const [min, max] = extent(data);
  return data.map((d, i) => ({
    x: P + (i * (W - 2 * P)) / Math.max(1, data.length - 1),
    y: H - P - ((finite(d.value) - min) / (max - min)) * (H - 2 * P),
  }));
}
export function LineChart({
  data,
  label = "Line chart",
  area = false,
}: {
  data: SeriesPoint[];
  label?: string;
  area?: boolean;
}) {
  const { palette: p } = useTheme();
  const xy = coords(data);
  const [min, max] = extent(data);
  const baseline = H - P - ((0 - min) / (max - min)) * (H - 2 * P);
  const pts = xy.map((v) => v.x + "," + v.y).join(" ");
  return (
    <Stack>
      <Svg
        width="100%"
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        accessible
        accessibilityLabel={
          label + ": " + data.map((d) => d.label + " " + d.value).join(", ")
        }
      >
        {area && xy.length > 0 && (
          <Path
            d={`M ${xy[0]!.x} ${baseline} L ${xy.map((v) => v.x + " " + v.y).join(" L ")} L ${xy.at(-1)!.x} ${baseline} Z`}
            fill={p.info}
            opacity={0.15}
          />
        )}
        <SVGLine
          x1={P}
          x2={W - P}
          y1={baseline}
          y2={baseline}
          stroke={p.border}
        />
        <Polyline
          points={pts}
          stroke={p.info}
          strokeWidth={3}
          fill="none"
          strokeLinejoin="round"
        />
        {xy.map((v, i) => (
          <Circle key={i} cx={v.x} cy={v.y} r={3} fill={p.info} />
        ))}
      </Svg>
      <HStack justify="space-between">
        {data
          .filter((_, i) => i === 0 || i === data.length - 1)
          .map((d, i) => (
            <Caption key={i}>{d.label}</Caption>
          ))}
      </HStack>
    </Stack>
  );
}
export function AreaChart(p: React.ComponentProps<typeof LineChart>) {
  return <LineChart {...p} area />;
}
export const Sparkline = LineChart;
export function BarChart({
  data,
  label = "Bar chart",
}: {
  data: SeriesPoint[];
  label?: string;
}) {
  const { palette: p } = useTheme();
  const [min, max] = extent(data);
  const w = (W - 2 * P) / Math.max(1, data.length);
  const y = (v: number) =>
    H - P - ((finite(v) - min) / (max - min)) * (H - 2 * P);
  const baseline = y(0);
  return (
    <Stack>
      <Svg
        width="100%"
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        accessible
        accessibilityLabel={
          label + ": " + data.map((d) => d.label + " " + d.value).join(", ")
        }
      >
        <SVGLine
          x1={P}
          x2={W - P}
          y1={baseline}
          y2={baseline}
          stroke={p.border}
        />
        {data.map((d, i) => {
          const end = y(d.value),
            h = Math.abs(baseline - end);
          return (
            <Rect
              key={i}
              x={P + i * w + w * 0.15}
              y={Math.min(end, baseline)}
              width={w * 0.7}
              height={h}
              rx={4}
              fill={p.info}
            />
          );
        })}
      </Svg>
      <HStack justify="space-between" gap={4}>
        {data.length <= 5
          ? data.map((d, i) => (
              <Caption
                key={i}
                numberOfLines={2}
                style={{ flex: 1, minWidth: 0, textAlign: "center" }}
              >
                {d.label}
              </Caption>
            ))
          : [data[0], data.at(-1)].map((d, i) => (
              <Caption
                key={i}
                numberOfLines={2}
                style={{
                  flex: 1,
                  minWidth: 0,
                  textAlign: i ? "right" : "left",
                }}
              >
                {d?.label}
              </Caption>
            ))}
      </HStack>
    </Stack>
  );
}
export function HorizontalBarChart({ data }: { data: SeriesPoint[] }) {
  const { palette } = useTheme();
  const [min, max] = extent(data);
  const zero = (-min / (max - min)) * 100;
  return (
    <Stack>
      {data.map((d, i) => (
        <Stack key={i} gap={4}>
          <HStack justify="space-between">
            <Caption>{d.label}</Caption>
            <Caption tabular>
              {Number.isFinite(d.value) ? d.value : "—"}
            </Caption>
          </HStack>
          <Box
            style={{
              height: 10,
              borderRadius: 5,
              backgroundColor: palette.muted,
            }}
          >
            <Box
              style={{
                height: 10,
                marginStart: `${Math.min(zero, ((finite(d.value) - min) / (max - min)) * 100)}%`,
                width: `${Math.abs(finite(d.value) / (max - min)) * 100}%`,
                borderRadius: 5,
                backgroundColor: palette.info,
              }}
            />
          </Box>
        </Stack>
      ))}
    </Stack>
  );
}
export function ProgressRing({
  value,
  label = "Progress",
}: {
  value: number;
  label?: string;
}) {
  const { palette: p } = useTheme();
  const r = 43,
    c = 2 * Math.PI * r,
    v = clamp(finite(value), 0, 100);
  return (
    <Stack align="center">
      <Svg
        width={108}
        height={108}
        viewBox="0 0 108 108"
        accessible
        accessibilityLabel={label + " " + v + " percent"}
      >
        <Circle
          cx={54}
          cy={54}
          r={r}
          stroke={p.muted}
          strokeWidth={9}
          fill="none"
        />
        <Circle
          cx={54}
          cy={54}
          r={r}
          stroke={p.info}
          strokeWidth={9}
          fill="none"
          strokeDasharray={[c, c]}
          strokeDashoffset={c * (1 - v / 100)}
          rotation={-90}
          origin="54,54"
          strokeLinecap="round"
        />
      </Svg>
      <Text weight="700">{Math.round(v)}%</Text>
      <Caption>{label}</Caption>
    </Stack>
  );
}
export const CircularProgress = ProgressRing;
const COLORS = ["#4C83C1", "#47A37A", "#D2964C", "#946CAF", "#82929E"];
export function DonutChart({ data }: { data: SeriesPoint[] }) {
  const { palette } = useTheme();
  const values = data.map((v) => Math.max(0, finite(v.value)));
  const sum = values.reduce((a, b) => a + b, 0);
  const r = 42,
    c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <HStack>
      <Svg
        width={112}
        height={112}
        viewBox="0 0 112 112"
        accessible
        accessibilityLabel={data.map((d) => d.label + " " + d.value).join(", ")}
      >
        <Circle
          cx={56}
          cy={56}
          r={r}
          fill="none"
          stroke={palette.muted}
          strokeWidth={16}
        />
        {values.map((v, i) => {
          const n = sum ? (c * v) / sum : 0;
          const x = (
            <Circle
              key={i}
              cx={56}
              cy={56}
              r={r}
              fill="none"
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={16}
              strokeDasharray={[n, c - n]}
              strokeDashoffset={-offset}
              rotation={-90}
              origin="56,56"
            />
          );
          offset += n;
          return x;
        })}
      </Svg>
      <Stack style={{ flex: 1 }}>
        {data.map((d, i) => (
          <HStack key={i}>
            <Box
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: COLORS[i % COLORS.length],
              }}
            />
            <Caption>
              {d.label}: {d.value}
            </Caption>
          </HStack>
        ))}
      </Stack>
    </HStack>
  );
}
export function TrendIndicator({ percent }: { percent: number }) {
  if (!Number.isFinite(percent)) return <Text muted>—</Text>;
  return (
    <Text tabular tone={percent >= 0 ? "success" : "error"}>
      {percent >= 0 ? "↑" : "↓"} {Math.abs(percent).toFixed(1)}%
    </Text>
  );
}
export function ChartLegend({
  items,
}: {
  items: { label: string; color: string }[];
}) {
  return (
    <HStack style={{ flexWrap: "wrap" }}>
      {items.map((i) => (
        <HStack key={i.label} gap={4}>
          <Box
            style={{
              width: 10,
              height: 10,
              borderRadius: 3,
              backgroundColor: i.color,
            }}
          />
          <Caption>{i.label}</Caption>
        </HStack>
      ))}
    </HStack>
  );
}
export function ChartTooltip({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Surface padding={8}>
      <Caption>{label}</Caption>
      <Text weight="600">{value}</Text>
    </Surface>
  );
}
export function StackedBarChart({
  data,
  series,
}: {
  data: { label: string; values: number[] }[];
  series: string[];
}) {
  const { palette } = useTheme();
  const max = Math.max(
    1,
    ...data.map((d) =>
      d.values.reduce((sum, v) => sum + Math.max(0, finite(v)), 0),
    ),
  );
  return (
    <Stack>
      {data.map((d, i) => (
        <Stack key={i} gap={4}>
          <Caption>{d.label}</Caption>
          <HStack
            gap={1}
            style={{
              height: 16,
              borderRadius: 6,
              overflow: "hidden",
              backgroundColor: palette.muted,
            }}
          >
            {d.values.map((v, j) => (
              <Box
                key={j}
                style={{
                  width: `${(Math.max(0, finite(v)) / max) * 100}%`,
                  height: 16,
                  backgroundColor: COLORS[j % COLORS.length],
                }}
              />
            ))}
          </HStack>
        </Stack>
      ))}
      <ChartLegend
        items={series.map((label, i) => ({
          label,
          color: COLORS[i % COLORS.length]!,
        }))}
      />
    </Stack>
  );
}
