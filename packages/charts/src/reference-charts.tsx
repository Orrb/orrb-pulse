import React from "react";
import Svg, { Path, Rect, Line, Circle, Polygon } from "react-native-svg";
import {
  Stack,
  HStack,
  Box,
  Surface,
  Text,
  Caption,
  Heading,
  useTheme,
  Button,
  Select,
} from "@orrb/pulse";
import { type SeriesPoint } from "./charts";
const W = 320,
  H = 180,
  P = 18;
const range = (values: number[]) => {
  const min = Math.min(0, ...values),
    max = Math.max(1, ...values);
  return { min, max, scale: (n: number) => (n - min) / (max - min) };
};
const colors = [
  "#13867B",
  "#3A6BC7",
  "#CA852B",
  "#7A8E9C",
  "#7567B5",
  "#657785",
];
const finite = (n: number) => (Number.isFinite(n) ? n : 0);
function ChartFrame({
  title,
  description,
  children,
  height = H,
}: React.PropsWithChildren<{
  title: string;
  description: string;
  height?: number;
}>) {
  return (
    <Stack gap={8}>
      <Heading variant="title">{title}</Heading>
      <Svg
        width="100%"
        height={height}
        viewBox={`0 0 ${W} ${H}`}
        accessible
        accessibilityLabel={title + ": " + description}
      >
        {children}
      </Svg>
      <Caption>{description}</Caption>
    </Stack>
  );
}
export function PieChart({
  data,
  label = "Ride distribution",
  showLegend = true,
}: {
  data: SeriesPoint[];
  label?: string;
  showLegend?: boolean;
}) {
  const values = data.map((d) => Math.max(0, finite(d.value)));
  const total = values.reduce((a, b) => a + b, 0);
  let angle = -Math.PI / 2;
  const r = 72,
    cx = 160,
    cy = 90;
  return (
    <Stack>
      <ChartFrame
        title={label}
        description={
          total
            ? data
                .map(
                  (d, i) =>
                    d.label +
                    " " +
                    Math.round((values[i]! / total) * 100) +
                    "%",
                )
                .join(", ")
            : "No positive values"
        }
      >
        {values.map((value, i) => {
          if (!total || !value) return null;
          const start = angle;
          angle += (2 * Math.PI * value) / total;
          const fill = colors[i % colors.length];
          if (value === total)
            return <Circle key={i} cx={cx} cy={cy} r={r} fill={fill} />;
          const a = [cx + r * Math.cos(start), cy + r * Math.sin(start)],
            b = [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
          return (
            <Path
              key={i}
              d={`M${cx} ${cy} L${a[0]} ${a[1]} A${r} ${r} 0 ${angle - start > Math.PI ? 1 : 0} 1 ${b[0]} ${b[1]} Z`}
              fill={fill}
            />
          );
        })}
      </ChartFrame>
      {showLegend && (
        <HStack style={{ flexWrap: "wrap" }}>
          {data.map((d, i) => (
            <HStack key={i} gap={4}>
              <Box
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 3,
                  backgroundColor: colors[i % colors.length],
                }}
              />
              <Caption>{d.label}</Caption>
            </HStack>
          ))}
        </HStack>
      )}
    </Stack>
  );
}
export function GaugeChart({
  value,
  min = 0,
  max = 100,
  label = "Route reliability",
  unit = "%",
}: {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  unit?: string;
}) {
  const { palette } = useTheme();
  const ratio =
    Number.isFinite(min) && Number.isFinite(max) && max > min
      ? Math.max(0, Math.min(1, (finite(value) - min) / (max - min)))
      : 0;
  const angle = Math.PI * (1 - ratio);
  const cx = 160,
    cy = 142,
    r = 112;
  const x = cx + r * Math.cos(angle),
    y = cy - r * Math.sin(angle);
  return (
    <Stack>
      <ChartFrame
        title={label}
        description={value + unit + " (range " + min + "–" + max + ")"}
      >
        <Path
          d="M48 142 A112 112 0 0 1 272 142"
          stroke={palette.muted}
          strokeWidth={20}
          strokeLinecap="round"
          fill="none"
        />
        {ratio > 0 && (
          <Path
            d={`M48 142 A112 112 0 0 1 ${x} ${y}`}
            stroke={palette.primary}
            strokeWidth={20}
            strokeLinecap="round"
            fill="none"
          />
        )}
        <Line
          x1={cx}
          y1={cy}
          x2={cx + 82 * Math.cos(angle)}
          y2={cy - 82 * Math.sin(angle)}
          stroke={palette.text}
          strokeWidth={3}
        />
        <Circle cx={cx} cy={cy} r={7} fill={palette.text} />
      </ChartFrame>
      <Heading style={{ textAlign: "center" }}>
        {value}
        {unit}
      </Heading>
    </Stack>
  );
}
export function RadarChart({
  data,
  max = 100,
  label = "Ride quality",
}: {
  data: SeriesPoint[];
  max?: number;
  label?: string;
}) {
  const { palette } = useTheme();
  const cx = 160,
    cy = 90,
    r = 72,
    n = data.length;
  const point = (i: number, f: number) => [
    cx + r * f * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / Math.max(1, n)),
    cy + r * f * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / Math.max(1, n)),
  ];
  const poly = (f: number) =>
    data.map((_, i) => point(i, f).join(",")).join(" ");
  return (
    <ChartFrame
      title={label}
      description={
        data.map((d) => d.label + " " + d.value).join(", ") || "No data"
      }
    >
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <Polygon key={f} points={poly(f)} stroke={palette.border} fill="none" />
      ))}
      {data.map((d, i) => {
        const [x, y] = point(i, 1);
        return (
          <Line
            key={d.label + i}
            x1={cx}
            x2={x}
            y1={cy}
            y2={y}
            stroke={palette.border}
          />
        );
      })}
      {n >= 3 && (
        <Polygon
          points={data
            .map((d, i) =>
              point(
                i,
                Math.max(0, Math.min(1, finite(d.value) / Math.max(1, max))),
              ).join(","),
            )
            .join(" ")}
          fill={palette.primary}
          fillOpacity={0.2}
          stroke={palette.primary}
          strokeWidth={2}
        />
      )}
    </ChartFrame>
  );
}
export type ScatterPoint = { x: number; y: number; label?: string };
export function ScatterChart({
  data,
  label = "Distance and duration",
  showGrid = true,
}: {
  data: ScatterPoint[];
  label?: string;
  showGrid?: boolean;
}) {
  const { palette } = useTheme();
  const xs = range(data.map((d) => finite(d.x))),
    ys = range(data.map((d) => finite(d.y)));
  return (
    <ChartFrame
      title={label}
      description={
        data
          .map((d) => (d.label ?? "Point") + ": " + d.x + ", " + d.y)
          .join("; ") || "No data"
      }
    >
      {showGrid &&
        [0, 0.25, 0.5, 0.75, 1].map((f) => (
          <React.Fragment key={f}>
            <Line
              x1={P}
              x2={W - P}
              y1={P + f * (H - 2 * P)}
              y2={P + f * (H - 2 * P)}
              stroke={palette.border}
            />
            <Line
              y1={P}
              y2={H - P}
              x1={P + f * (W - 2 * P)}
              x2={P + f * (W - 2 * P)}
              stroke={palette.border}
            />
          </React.Fragment>
        ))}
      {data.map((d, i) => (
        <Circle
          key={i}
          cx={P + xs.scale(finite(d.x)) * (W - 2 * P)}
          cy={H - P - ys.scale(finite(d.y)) * (H - 2 * P)}
          r={5}
          fill={palette.primary}
          fillOpacity={0.8}
        />
      ))}
    </ChartFrame>
  );
}
export type HeatCell = { row: string; column: string; value: number };
export function HeatMap({
  data,
  label = "Commute demand",
}: {
  data: HeatCell[];
  label?: string;
}) {
  const { palette } = useTheme();
  const rows = [...new Set(data.map((d) => d.row))],
    cols = [...new Set(data.map((d) => d.column))],
    max = Math.max(1, ...data.map((d) => finite(d.value)));
  const cw = (W - 2 * P) / Math.max(1, cols.length),
    ch = (H - 2 * P) / Math.max(1, rows.length);
  return (
    <ChartFrame
      title={label}
      description={
        data.map((d) => d.row + " / " + d.column + ": " + d.value).join("; ") ||
        "No data"
      }
    >
      {data.map((d, i) => (
        <Rect
          key={i}
          x={P + cols.indexOf(d.column) * cw + 1}
          y={P + rows.indexOf(d.row) * ch + 1}
          width={Math.max(1, cw - 2)}
          height={Math.max(1, ch - 2)}
          rx={4}
          fill={palette.primary}
          fillOpacity={Math.max(0.08, Math.min(1, finite(d.value) / max))}
        />
      ))}
    </ChartFrame>
  );
}
export type BoxPlotPoint = {
  label: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
};
export function BoxPlot({
  data,
  label = "Ride duration distribution",
}: {
  data: BoxPlotPoint[];
  label?: string;
}) {
  const { palette } = useTheme();
  const scale = range(data.flatMap((d) => [finite(d.min), finite(d.max)]));
  const y = (n: number) => H - P - scale.scale(finite(n)) * (H - 2 * P);
  const cw = (W - 2 * P) / Math.max(1, data.length);
  return (
    <ChartFrame
      title={label}
      description={
        data
          .map(
            (d) =>
              d.label + ": " + [d.min, d.q1, d.median, d.q3, d.max].join(", "),
          )
          .join("; ") || "No data"
      }
    >
      {data.map((d, i) => {
        const x = P + cw * (i + 0.5),
          w = Math.min(40, cw * 0.65);
        return (
          <React.Fragment key={i}>
            <Line
              x1={x}
              x2={x}
              y1={y(d.min)}
              y2={y(d.max)}
              stroke={palette.text}
            />
            <Line
              x1={x - w / 3}
              x2={x + w / 3}
              y1={y(d.min)}
              y2={y(d.min)}
              stroke={palette.text}
            />
            <Line
              x1={x - w / 3}
              x2={x + w / 3}
              y1={y(d.max)}
              y2={y(d.max)}
              stroke={palette.text}
            />
            <Rect
              x={x - w / 2}
              y={Math.min(y(d.q1), y(d.q3))}
              width={w}
              height={Math.max(1, Math.abs(y(d.q1) - y(d.q3)))}
              fill={palette.primary}
              fillOpacity={0.3}
              stroke={palette.primary}
            />
            <Line
              x1={x - w / 2}
              x2={x + w / 2}
              y1={y(d.median)}
              y2={y(d.median)}
              stroke={palette.text}
              strokeWidth={2}
            />
          </React.Fragment>
        );
      })}
    </ChartFrame>
  );
}
export function Histogram({
  values,
  bins = 6,
  label = "Ride durations",
}: {
  values: number[];
  bins?: number;
  label?: string;
}) {
  const { palette } = useTheme();
  const valid = values.filter(Number.isFinite);
  const min = Math.min(...valid, 0),
    max = Math.max(...valid, 1),
    n = Math.max(
      1,
      Math.min(40, Math.floor(Number.isFinite(bins) ? bins : 10)),
    ),
    width = (max - min) / n || 1;
  const counts = Array.from({ length: n }, () => 0);
  valid.forEach((v) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor((v - min) / width)));
    counts[i]! += 1;
  });
  const top = Math.max(1, ...counts),
    cw = (W - 2 * P) / n;
  return (
    <ChartFrame
      title={label}
      description={
        valid.length
          ? counts
              .map(
                (c, i) =>
                  `${(min + i * width).toFixed(1)}–${(min + (i + 1) * width).toFixed(1)}: ${c}`,
              )
              .join("; ")
          : "No data"
      }
    >
      {counts.map((c, i) => {
        const h = (c / top) * (H - 2 * P);
        return (
          <Rect
            key={i}
            x={P + i * cw + 1}
            y={H - P - h}
            width={Math.max(1, cw - 2)}
            height={h}
            fill={palette.primary}
            rx={2}
          />
        );
      })}
    </ChartFrame>
  );
}
export function ScorePlot({
  data,
  label = "Match scores",
  threshold = 70,
}: {
  data: SeriesPoint[];
  label?: string;
  threshold?: number;
}) {
  const { palette } = useTheme();
  const cw = (W - 2 * P) / Math.max(1, data.length),
    y = (n: number) =>
      H - P - (Math.max(0, Math.min(100, finite(n))) / 100) * (H - 2 * P);
  return (
    <ChartFrame
      title={label}
      description={
        "Threshold " +
        threshold +
        "; " +
        data.map((d) => d.label + " " + d.value).join(", ")
      }
    >
      <Line
        x1={P}
        x2={W - P}
        y1={y(threshold)}
        y2={y(threshold)}
        stroke={palette.secondary}
        strokeDasharray="4 4"
      />
      {data.map((d, i) => (
        <Circle
          key={i}
          cx={P + cw * (i + 0.5)}
          cy={y(d.value)}
          r={6}
          fill={d.value >= threshold ? palette.success : palette.warning}
        />
      ))}
    </ChartFrame>
  );
}
export type GanttTask = {
  id: string;
  label: string;
  start: number;
  end: number;
  progress?: number;
};
export function GanttChart({
  tasks,
  label = "Commute schedule",
  unit = "hours",
}: {
  tasks: GanttTask[];
  label?: string;
  unit?: string;
}) {
  const { palette } = useTheme();
  const rr = range(tasks.flatMap((t) => [finite(t.start), finite(t.end)]));
  const ch = (H - 2 * P) / Math.max(1, tasks.length);
  return (
    <ChartFrame
      title={label}
      description={
        tasks
          .map((t) => `${t.label}: ${t.start}–${t.end} ${unit}`)
          .join("; ") || "No tasks"
      }
    >
      {tasks.map((t, i) => {
        const x = P + rr.scale(finite(t.start)) * (W - 2 * P),
          w = Math.max(
            0,
            (rr.scale(finite(t.end)) - rr.scale(finite(t.start))) * (W - 2 * P),
          ),
          y = P + i * ch + 4,
          h = Math.max(2, ch - 8);
        return (
          <React.Fragment key={t.id}>
            <Rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={4}
              fill={palette.muted}
            />
            <Rect
              x={x}
              y={y}
              width={
                (w * Math.max(0, Math.min(100, finite(t.progress ?? 100)))) /
                100
              }
              height={h}
              rx={4}
              fill={palette.primary}
            />
          </React.Fragment>
        );
      })}
    </ChartFrame>
  );
}
export function ChartCard({
  title,
  subtitle,
  children,
  filterOptions = [],
  filterValue,
  onFilterChange,
  onRefresh,
}: React.PropsWithChildren<{
  title: string;
  subtitle?: string;
  filterOptions?: { label: string; value: string }[];
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  onRefresh?: () => void;
}>) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <Box style={{ flex: 1 }}>
            <Heading variant="title">{title}</Heading>
            {subtitle && <Caption>{subtitle}</Caption>}
          </Box>
          {onRefresh && (
            <Button label="Refresh" variant="ghost" onPress={onRefresh} />
          )}
        </HStack>
        {onFilterChange && filterOptions.length > 0 && (
          <Select
            label="Period"
            options={filterOptions}
            value={filterValue ?? ""}
            onChange={onFilterChange}
          />
        )}
        {children}
      </Stack>
    </Surface>
  );
}
export function ChartStatusCard({
  title,
  value,
  change,
  description,
}: {
  title: string;
  value: string | number;
  change?: number;
  description?: string;
}) {
  return (
    <Surface>
      <Stack gap={6}>
        <Caption>{title}</Caption>
        <Heading>{value}</Heading>
        {change !== undefined && (
          <Text tone={change >= 0 ? "success" : "error"}>
            {change >= 0 ? "+" : ""}
            {change}%
          </Text>
        )}
        {description && <Caption>{description}</Caption>}
      </Stack>
    </Surface>
  );
}

export type GanttTaskV2 = {
  id: string;
  title: string;
  start: number;
  end: number;
  progress?: number;
};
/** Accessible task timeline; start/end are numeric offsets in the same unit. */
export function GanttChartV2({
  tasks,
  title = "Project timeline",
  selected,
  onSelect,
}: {
  tasks: GanttTaskV2[];
  title?: string;
  selected?: string;
  onSelect?: (id: string) => void;
}) {
  const { palette } = useTheme();
  const valid = tasks.filter(
    (task) =>
      Number.isFinite(task.start) &&
      Number.isFinite(task.end) &&
      task.end >= task.start,
  );
  const min = Math.min(0, ...valid.map((task) => task.start));
  const max = Math.max(min + 1, ...valid.map((task) => task.end));
  const span = max - min;
  return (
    <Surface>
      <Stack>
        <Heading variant="title">{title}</Heading>
        <Caption>
          Start {min} · End {max}
        </Caption>
        {!valid.length && <Caption>No scheduled tasks</Caption>}
        {valid.map((task) => {
          const progress = Number.isFinite(task.progress)
            ? Math.max(0, Math.min(100, task.progress ?? 0))
            : 0;
          return (
            <Stack key={task.id} gap={4}>
              <HStack>
                <Box style={{ flex: 1 }}>
                  <Text>{task.title}</Text>
                </Box>
                <Caption>
                  {task.start}–{task.end} · {progress}%
                </Caption>
              </HStack>
              <Box
                style={{
                  height: 12,
                  backgroundColor: palette.muted,
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <Box
                  style={{
                    position: "absolute",
                    left: `${((task.start - min) / span) * 100}%`,
                    width: `${Math.max(1, ((task.end - task.start) / span) * 100)}%`,
                    height: 12,
                    backgroundColor: palette.primary,
                    borderRadius: 6,
                    opacity: selected === task.id ? 1 : 0.65,
                  }}
                />
              </Box>
              {onSelect && (
                <Button
                  size="sm"
                  label={
                    selected === task.id ? "Selected" : "Select " + task.title
                  }
                  variant="outline"
                  accessibilityState={{ selected: selected === task.id }}
                  onPress={() => onSelect(task.id)}
                />
              )}
            </Stack>
          );
        })}
      </Stack>
    </Surface>
  );
}
