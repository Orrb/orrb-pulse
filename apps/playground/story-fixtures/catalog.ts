import React from "react";
import * as Pulse from "@orrb/pulse";
import * as Icons from "@orrb/pulse-icons";
import * as Rides from "@orrb/pulse-rides";
import * as Charts from "@orrb/pulse-charts";
import { ThemePreview } from "./theme-preview";
import { BoxPreviewContent } from "./box-preview";
import { mediaSampleUri } from "./media";

export const exampleNode = React.createElement(
  Pulse.Text,
  null,
  "Your morning commute",
);
export const copyIconNode = React.createElement(Icons.Icon, { name: "copy" });
export const themePreviewNode = React.createElement(ThemePreview);
export const boxPreviewNode = React.createElement(BoxPreviewContent);
export const sampleImage = {
  uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
};
export type Fixture = {
  name: string;
  group: string;
  component: React.ComponentType<Record<string, unknown>>;
  props: Record<string, unknown>;
};
export const fixtures: Fixture[] = [
  {
    name: "AreaChart",
    group: "Charts",
    component: Charts.AreaChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [{ label: "Book ride", value: 50 }],
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "BarChart",
    group: "Charts",
    component: Charts.BarChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [{ label: "Book ride", value: 50 }],
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "BoxPlot",
    group: "Charts",
    component: Charts.BoxPlot as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { label: "Mon", min: 15, q1: 20, median: 25, q3: 32, max: 42 },
        { label: "Tue", min: 12, q1: 18, median: 28, q3: 34, max: 46 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ChartCard",
    group: "Charts",
    component: Charts.ChartCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Commute trends",
      subtitle: "This week",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "ChartLegend",
    group: "Charts",
    component: Charts.ChartLegend as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { items: [{ label: "Book ride", color: "#38A169" }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ChartStatusCard",
    group: "Charts",
    component: Charts.ChartStatusCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "On time",
      value: "98%",
      change: 2,
      description: "Compared with last week",
    } as Record<string, unknown>,
  },
  {
    name: "ChartTooltip",
    group: "Charts",
    component: Charts.ChartTooltip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", value: "sample" } as Record<string, unknown>,
  },
  {
    name: "CircularProgress",
    group: "Charts",
    component: Charts.CircularProgress as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "DonutChart",
    group: "Charts",
    component: Charts.DonutChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { data: [{ label: "Book ride", value: 50 }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "GanttChart",
    group: "Charts",
    component: Charts.GanttChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      tasks: [
        { id: "pickup", label: "Pickup", start: 0, end: 1, progress: 100 },
        { id: "trip", label: "Commute", start: 1, end: 5, progress: 70 },
        { id: "drop", label: "Drop-off", start: 5, end: 6, progress: 0 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "GanttChartV2",
    group: "Charts",
    component: Charts.GanttChartV2 as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      tasks: [
        { id: "1", title: "Discovery", start: 0, end: 4, progress: 100 },
        { id: "2", title: "Implementation", start: 3, end: 10, progress: 60 },
        { id: "3", title: "Review", start: 8, end: 12, progress: 20 },
      ],
      title: "Delivery plan",
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "GaugeChart",
    group: "Charts",
    component: Charts.GaugeChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 98, label: "On-time percentage" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "HeatMap",
    group: "Charts",
    component: Charts.HeatMap as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { row: "Morning", column: "Mon", value: 8 },
        { row: "Morning", column: "Tue", value: 13 },
        { row: "Evening", column: "Mon", value: 5 },
        { row: "Evening", column: "Tue", value: 9 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "Histogram",
    group: "Charts",
    component: Charts.Histogram as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      values: [18, 20, 22, 23, 24, 25, 25, 27, 29, 30, 35, 42],
      bins: 5,
    } as Record<string, unknown>,
  },
  {
    name: "HorizontalBarChart",
    group: "Charts",
    component: Charts.HorizontalBarChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { data: [{ label: "Book ride", value: 50 }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "LineChart",
    group: "Charts",
    component: Charts.LineChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [{ label: "Book ride", value: 50 }],
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "PieChart",
    group: "Charts",
    component: Charts.PieChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { label: "Mon", value: 60 },
        { label: "Tue", value: 85 },
        { label: "Wed", value: 72 },
        { label: "Thu", value: 96 },
        { label: "Fri", value: 89 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ProgressRing",
    group: "Charts",
    component: Charts.ProgressRing as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "RadarChart",
    group: "Charts",
    component: Charts.RadarChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { label: "Mon", value: 60 },
        { label: "Tue", value: 85 },
        { label: "Wed", value: 72 },
        { label: "Thu", value: 96 },
        { label: "Fri", value: 89 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ScatterChart",
    group: "Charts",
    component: Charts.ScatterChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { x: 7, y: 19, label: "Mon" },
        { x: 12, y: 26, label: "Tue" },
        { x: 19, y: 42, label: "Wed" },
        { x: 25, y: 52, label: "Thu" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ScorePlot",
    group: "Charts",
    component: Charts.ScorePlot as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [
        { label: "Mon", value: 60 },
        { label: "Tue", value: 85 },
        { label: "Wed", value: 72 },
        { label: "Thu", value: 96 },
        { label: "Fri", value: 89 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "Sparkline",
    group: "Charts",
    component: Charts.Sparkline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [{ label: "Book ride", value: 50 }],
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "StackedBarChart",
    group: "Charts",
    component: Charts.StackedBarChart as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: [{ label: "Book ride", values: [1] }],
      series: ["Example series"],
    } as Record<string, unknown>,
  },
  {
    name: "TrendIndicator",
    group: "Charts",
    component: Charts.TrendIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { percent: 85 } as Record<string, unknown>,
  },
  {
    name: "Icon",
    group: "Icons",
    component: Icons.Icon as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "search", size: 28 } as Record<string, unknown>,
  },
  {
    name: "ReferenceIcon",
    group: "Icons",
    component: Icons.ReferenceIcon as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "AccountSetting02Icon", size: 28 } as Record<
      string,
      unknown
    >,
  },
  {
    name: "AbsoluteContainer",
    group: "Layouts/Structure",
    component: Pulse.AbsoluteContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Accordion",
    group: "Molecules/Disclosure",
    component: Pulse.Accordion as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Ride details",
      description: "Pickup and departure information",
      children: exampleNode,
      onOpenChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AccordionGroup",
    group: "Molecules/Disclosure",
    component: Pulse.AccordionGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        {
          id: "example-1",
          title: "Your upcoming commute",
          content: exampleNode,
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ActionButton",
    group: "Atoms/Actions",
    component: Pulse.ActionButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Message driver", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ActionSheet",
    group: "Molecules/Overlays",
    component: Pulse.ActionSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      actions: [{ label: "Continue", onPress: () => undefined }],
    } as Record<string, unknown>,
  },
  {
    name: "ActivityFeed",
    group: "Molecules/Lists",
    component: Pulse.ActivityFeed as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [{ id: "example-1", title: "Your upcoming commute" }],
    } as Record<string, unknown>,
  },
  {
    name: "ActivityIndicator",
    group: "Feedback",
    component: Pulse.ActivityIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "AdaptiveMenu",
    group: "Navigation",
    component: Pulse.AdaptiveMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      value: "morning",
      onChange: () => undefined,
      searchable: true,
    } as Record<string, unknown>,
  },
  {
    name: "AddressCard",
    group: "Media & location/Location",
    component: Pulse.AddressCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      place: { id: "example-1", label: "Book ride", address: "Chennai, India" },
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AdornmentButton",
    group: "Atoms/Compatibility",
    component: Pulse.AdornmentButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Copy address",
      icon: copyIconNode,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AIFormBuilder",
    group: "Organisms/Workflows",
    component: Pulse.AIFormBuilder as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      fields: [{ key: "pickup", label: "Pickup", required: true }],
      onGenerate: async () => [
        { key: "destination", label: "Destination", required: true },
      ],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AlertDialog",
    group: "Molecules/Overlays",
    component: Pulse.AlertDialog as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
      message: "Your ride is ready",
    } as Record<string, unknown>,
  },
  {
    name: "AnnotationOptionsPanel",
    group: "Media & location/Annotation",
    component: Pulse.AnnotationOptionsPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Review point",
      tool: "note",
      onLabelChange: () => undefined,
      onToolChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AppBar",
    group: "Navigation",
    component: Pulse.AppBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute" } as Record<string, unknown>,
  },
  {
    name: "Arrow",
    group: "Atoms/Actions",
    component: Pulse.Arrow as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "AspectRatioContainer",
    group: "Layouts/Structure",
    component: Pulse.AspectRatioContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "AsyncState",
    group: "Organisms/Reusable patterns",
    component: Pulse.AsyncState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { status: "ready", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "AttachmentCard",
    group: "Media & location/Media",
    component: Pulse.AttachmentCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        name: "Ananya Rao",
        uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
      },
    } as Record<string, unknown>,
  },
  {
    name: "AttachmentList",
    group: "Media & location/Media",
    component: Pulse.AttachmentList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      files: [
        {
          name: "Ananya Rao",
          uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "AttachmentModal",
    group: "Organisms/Evidence",
    component: Pulse.AttachmentModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "AttachmentPreview",
    group: "Organisms/Evidence",
    component: Pulse.AttachmentPreview as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        uri: sampleImage.uri,
        name: "Reference photo",
        mimeType: "image/png",
      },
    } as Record<string, unknown>,
  },
  {
    name: "AttachmentPreviewModal",
    group: "Media & location/Media",
    component: Pulse.AttachmentPreviewModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      file: {
        name: "Journey notes.txt",
        uri: "https://example.invalid/notes.txt",
        mimeType: "text/plain",
      },
      text: "Meet near the security booth.",
    } as Record<string, unknown>,
  },
  {
    name: "Attachments",
    group: "Media & location/Media",
    component: Pulse.Attachments as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      files: [
        {
          name: "Journey notes.txt",
          uri: "https://example.invalid/notes.txt",
          mimeType: "text/plain",
        },
      ],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AudioCaptureModal",
    group: "Media & location/Capture",
    component: Pulse.AudioCaptureModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      onCapture: () => undefined,
      onStop: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AudioModal",
    group: "Media & location/Capture",
    component: Pulse.AudioModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Voice note",
      duration: 84,
      position: 24,
      playing: false,
      onPlay: () => undefined,
      onPause: () => undefined,
      onSeek: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AudioOptions",
    group: "Media & location/Capture",
    component: Pulse.AudioOptions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "AudioPlayer",
    group: "Media & location/Capture",
    component: Pulse.AudioPlayer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Voice note",
      duration: 84,
      position: 24,
      playing: false,
      onPlay: () => undefined,
      onPause: () => undefined,
      onSeek: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AuditTrailComparison",
    group: "Organisms/Workflows",
    component: Pulse.AuditTrailComparison as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      changes: [
        {
          id: "1",
          label: "Pickup location",
          before: "Gate 1",
          after: "Gate 2",
          changedBy: "Driver",
          changedAt: "Today",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "AutoComplete",
    group: "Molecules/Forms",
    component: Pulse.AutoComplete as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
      onSelect: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "AutoCompleteWithActionButton",
    group: "Molecules/Forms",
    component:
      Pulse.AutoCompleteWithActionButton as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
      onSelect: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "AvailabilitySelector",
    group: "Molecules/Scheduling",
    component: Pulse.AvailabilitySelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      slots: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Avatar",
    group: "Atoms/Identity & status",
    component: Pulse.Avatar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "Ananya Rao", size: "xlarge" } as Record<string, unknown>,
  },
  {
    name: "AvatarGroup",
    group: "Molecules/Cards",
    component: Pulse.AvatarGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      people: [{ name: "Ananya Rao" }, { name: "Ravi Kumar" }],
    } as Record<string, unknown>,
  },
  {
    name: "AvatarSplitGroup",
    group: "Molecules/Cards",
    component: Pulse.AvatarSplitGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { people: [{ name: "Ananya Rao" }, { name: "Arjun R." }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "BackButton",
    group: "Atoms/Actions",
    component: Pulse.BackButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Back", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Backdrop",
    group: "Layouts/Surfaces",
    component: Pulse.Backdrop as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Badge",
    group: "Atoms/Identity & status",
    component: Pulse.Badge as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Verified", tone: "success" } as Record<string, unknown>,
  },
  {
    name: "Banner",
    group: "Feedback",
    component: Pulse.Banner as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      message: "Your ride is ready",
      tone: "info",
      onDismiss: () => undefined,
      onAction: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "BatchActionBar",
    group: "Organisms/Reusable patterns",
    component: Pulse.BatchActionBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      count: 3,
      actions: [
        { id: "archive", label: "Archive" },
        { id: "export", label: "Export" },
      ],
      onAction: () => undefined,
      onClear: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "BottomNavigation",
    group: "Navigation",
    component: Pulse.BottomNavigation as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "BottomSheet",
    group: "Molecules/Overlays",
    component: Pulse.BottomSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      title: "Ride details",
      children: boxPreviewNode,
      onClose: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Box",
    group: "Layouts/Structure",
    component: Pulse.Box as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: boxPreviewNode,
      direction: "column",
      gap: 8,
      padding: 12,
      background: "muted",
      radius: 12,
    } as Record<string, unknown>,
  },
  {
    name: "BreadcrumbLegendsPanel",
    group: "Navigation",
    component: Pulse.BreadcrumbLegendsPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "home", label: "Home" },
        { id: "rides", label: "Rides" },
      ],
      legend: [{ label: "Confirmed", tone: "success" }],
    } as Record<string, unknown>,
  },
  {
    name: "Breadcrumbs",
    group: "Navigation",
    component: Pulse.Breadcrumbs as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "home", label: "Home" },
        { id: "rides", label: "Rides" },
        { id: "details", label: "Details" },
      ],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Button",
    group: "Atoms/Actions",
    component: Pulse.Button as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "Book Ride", variant: "primary" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ButtonGroup",
    group: "Molecules/Actions",
    component: Pulse.ButtonGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Calendar",
    group: "Molecules/Scheduling",
    component: Pulse.Calendar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CalendarStrip",
    group: "Molecules/Scheduling",
    component: Pulse.CalendarStrip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CameraPicker",
    group: "Media & location/Media",
    component: Pulse.CameraPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPick: () => undefined,
      onError: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CameraToolbarActions",
    group: "Media & location/Capture",
    component: Pulse.CameraToolbarActions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onCapture: () => undefined, onCancel: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Canvas",
    group: "Layouts/Structure",
    component: Pulse.Canvas as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CanvasActions",
    group: "Molecules/Actions",
    component: Pulse.CanvasActions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onSearch: () => undefined,
      onFullscreen: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Caption",
    group: "Atoms/Typography",
    component: Pulse.Caption as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "400 m · 4 min walk" } as Record<string, unknown>,
  },
  {
    name: "CaptureEmptyState",
    group: "Organisms/Evidence",
    component: Pulse.CaptureEmptyState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onAction: () => undefined } as Record<string, unknown>,
  },
  {
    name: "Card",
    group: "Layouts/Surfaces",
    component: Pulse.Card as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      selected: false,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CardBody",
    group: "Molecules/Cards",
    component: Pulse.CardBody as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CardDescription",
    group: "Molecules/Cards",
    component: Pulse.CardDescription as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CardDivider",
    group: "Molecules/Cards",
    component: Pulse.CardDivider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "CardFooter",
    group: "Molecules/Cards",
    component: Pulse.CardFooter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CardMedia",
    group: "Molecules/Cards",
    component: Pulse.CardMedia as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CardMetadata",
    group: "Molecules/Cards",
    component: Pulse.CardMetadata as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CardSkeleton",
    group: "Molecules/Cards",
    component: Pulse.CardSkeleton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode, selected: false } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CardTitle",
    group: "Molecules/Cards",
    component: Pulse.CardTitle as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Carousel",
    group: "Molecules/Lists",
    component: Pulse.Carousel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { pageWidth: 1, children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CarouselPagination",
    group: "Molecules/Lists",
    component: Pulse.CarouselPagination as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { count: 3, index: 0 } as Record<string, unknown>,
  },
  {
    name: "CharacterCounter",
    group: "Atoms/Form controls",
    component: Pulse.CharacterCounter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: "Meet near the security booth.", max: 120 } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Checkbox",
    group: "Atoms/Form controls",
    component: Pulse.Checkbox as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Share ride updates",
      description: "Send live status to trusted contacts",
      checked: false,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CheckboxCard",
    group: "Molecules/Forms",
    component: Pulse.CheckboxCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      checked: false,
      onChange: () => undefined,
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "CheckboxGroup",
    group: "Molecules/Forms",
    component: Pulse.CheckboxGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: ["sample"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Chip",
    group: "Atoms/Identity & status",
    component: Pulse.Chip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Morning rides",
      onPress: () => undefined,
      selected: false,
    } as Record<string, unknown>,
  },
  {
    name: "CloseButton",
    group: "Atoms/Actions",
    component: Pulse.CloseButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Close", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CodeSnippet",
    group: "Organisms/Application patterns",
    component: Pulse.CodeSnippet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { code: '<Button variant="primary">Book Ride</Button>' } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CollapsibleContainer",
    group: "Molecules/Disclosure",
    component: Pulse.CollapsibleContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      open: false,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "CollapsibleHeader",
    group: "Navigation",
    component: Pulse.CollapsibleHeader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CollapsibleToggleSidePanel",
    group: "Organisms/Application patterns",
    component:
      Pulse.CollapsibleToggleSidePanel as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ColorSelector",
    group: "Atoms/Form controls",
    component: Pulse.ColorSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { defaultValue: "#167A70" } as Record<string, unknown>,
  },
  {
    name: "Column",
    group: "Layouts/Structure",
    component: Pulse.Column as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CommandPalette",
    group: "Organisms/Reusable patterns",
    component: Pulse.CommandPalette as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      commands: [
        { id: "1", title: "Create ride", detail: "New commute" },
        { id: "2", title: "Open settings" },
        { id: "3", title: "View reports" },
      ],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Configuration",
    group: "Organisms/Workflows",
    component: Pulse.Configuration as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Ride preferences",
      items: [
        { id: "notify", label: "Trip reminders", enabled: true },
        { id: "location", label: "Share location", enabled: false },
      ],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ConfirmationDialog",
    group: "Molecules/Overlays",
    component: Pulse.ConfirmationDialog as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
      message: "Your ride is ready",
      onConfirm: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Container",
    group: "Layouts/Structure",
    component: Pulse.Container as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "ContextMenu",
    group: "Molecules/Overlays",
    component: Pulse.ContextMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Ride actions",
      actions: [
        { id: "save", label: "Save ride", onPress: () => undefined },
        {
          id: "delete",
          label: "Delete saved ride",
          destructive: true,
          onPress: () => undefined,
        },
      ],
      onOpenChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CopyableField",
    group: "Organisms/Reusable patterns",
    component: Pulse.CopyableField as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Booking reference", value: "ORRB-1024" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CopyButton",
    group: "Atoms/Actions",
    component: Pulse.CopyButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: "TS 09 •• 4821", onCopied: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Countdown",
    group: "Molecules/Scheduling",
    component: Pulse.Countdown as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { until: new Date("2027-01-04T08:15:00") } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Counter",
    group: "Atoms/Form controls",
    component: Pulse.Counter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Seats",
      value: 2,
      min: 1,
      max: 4,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CountryCodePicker",
    group: "Molecules/Forms",
    component: Pulse.CountryCodePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: "sample", onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Create",
    group: "Organisms/Application patterns",
    component: Pulse.Create as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Create ride",
      fields: [
        { key: "pickup", label: "Pickup", required: true },
        { key: "destination", label: "Destination", required: true },
      ],
      onSubmit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CRUD",
    group: "Organisms/Application patterns",
    component: Pulse.CRUD as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ...{
        columns: [
          { key: "route", label: "Route" },
          { key: "seats", label: "Seats" },
        ],
        rows: [
          { id: "am", route: "Cyber Towers", seats: 2 },
          { id: "pm", route: "Gachibowli", seats: 3 },
        ],
      },
      title: "Saved routes",
      onAdd: () => undefined,
      onEdit: () => undefined,
      onDelete: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CssBaseline",
    group: "Foundations/Theme",
    component: Pulse.CssBaseline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CurrencyInput",
    group: "Molecules/Forms",
    component: Pulse.CurrencyInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "CurrencyText",
    group: "Atoms/Typography",
    component: Pulse.CurrencyText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 120 } as Record<string, unknown>,
  },
  {
    name: "CurrentLocationButton",
    group: "Media & location/Location",
    component: Pulse.CurrentLocationButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onLocation: () => undefined,
      onError: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "CustomRowExpandByCell",
    group: "Organisms/Data",
    component: Pulse.CustomRowExpandByCell as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "CustomStyleWrapper",
    group: "Layouts/Structure",
    component: Pulse.CustomStyleWrapper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "CustomTabPanel",
    group: "Navigation",
    component: Pulse.CustomTabPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 0, index: 0, children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Dashboard",
    group: "Organisms/Application patterns",
    component: Pulse.Dashboard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Commute dashboard",
      widgets: [{ id: "1", title: "This week", content: exampleNode }],
    } as Record<string, unknown>,
  },
  {
    name: "DataGrid",
    group: "Organisms/Data",
    component: Pulse.DataGrid as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "DataGridComparison",
    group: "Organisms/Data",
    component: Pulse.DataGridComparison as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [{ key: "seats", label: "Seats" }],
      before: [{ id: "Ride 1", seats: 3 }],
      after: [{ id: "Ride 1", seats: 2 }],
    } as Record<string, unknown>,
  },
  {
    name: "DataGridToolbar",
    group: "Organisms/Data",
    component: Pulse.DataGridToolbar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      query: "",
      onSearch: () => undefined,
      onAdd: () => undefined,
      onExport: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DataGridWidget",
    group: "Organisms/Data",
    component: Pulse.DataGridWidget as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "DatahubDahboard",
    group: "Organisms/Application patterns",
    component: Pulse.DatahubDahboard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      sources: [
        { id: "1", name: "Ride history", status: "connected", records: 126 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "DatahubDashboard",
    group: "Organisms/Application patterns",
    component: Pulse.DatahubDashboard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      sources: [
        { id: "1", name: "Ride history", status: "connected", records: 126 },
        { id: "2", name: "Saved routes", status: "syncing", records: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "DatePicker",
    group: "Molecules/Scheduling",
    component: Pulse.DatePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "DateRangePicker",
    group: "Molecules/Scheduling",
    component: Pulse.DateRangePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      start: new Date("2027-01-04T08:15:00"),
      end: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DateTimePicker",
    group: "Molecules/Scheduling",
    component: Pulse.DateTimePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "DescriptionList",
    group: "Molecules/Lists",
    component: Pulse.DescriptionList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { items: [{ label: "Book ride", value: exampleNode }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "DeviceSettingsMenu",
    group: "Media & location/Capture",
    component: Pulse.DeviceSettingsMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      devices: [
        { value: "built-in", label: "Built-in microphone" },
        { value: "headset", label: "Headset" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "DistanceIndicator",
    group: "Media & location/Location",
    component: Pulse.DistanceIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { km: 18 } as Record<string, unknown>,
  },
  {
    name: "Divider",
    group: "Atoms/Decorations",
    component: Pulse.Divider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { orientation: "horizontal" } as Record<string, unknown>,
  },
  {
    name: "DocumentPicker",
    group: "Media & location/Media",
    component: Pulse.DocumentPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPick: () => undefined,
      onError: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DocumentPreview",
    group: "Media & location/Media",
    component: Pulse.DocumentPreview as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "Ananya Rao", onOpen: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "DocumentRenderer",
    group: "Media & location/Media",
    component: Pulse.DocumentRenderer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        name: "Journey notes.txt",
        uri: "https://example.invalid/notes.txt",
        mimeType: "text/plain",
      },
      text: "Meet near the security booth.",
    } as Record<string, unknown>,
  },
  {
    name: "DraggableBottomSheet",
    group: "Molecules/Overlays",
    component: Pulse.DraggableBottomSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "DraggableItem",
    group: "Molecules/Gestures",
    component: Pulse.DraggableItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      bounds: { minX: -40, maxX: 40, minY: -30, maxY: 30 },
      style: { height: 120 },
      onPositionChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DraggableListItem",
    group: "Molecules/Lists",
    component: Pulse.DraggableListItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      bounds: { minX: -40, maxX: 40, minY: -30, maxY: 30 },
      style: { height: 120 },
    } as Record<string, unknown>,
  },
  {
    name: "Drawer",
    group: "Navigation",
    component: Pulse.Drawer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "DriverLocationMarker",
    group: "Media & location/Location",
    component: Pulse.DriverLocationMarker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Dropdown",
    group: "Molecules/Overlays",
    component: Pulse.Dropdown as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DropdownMenu",
    group: "Molecules/Overlays",
    component: Pulse.DropdownMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      actions: [{ label: "Book ride", onPress: () => undefined }],
      open: false,
    } as Record<string, unknown>,
  },
  {
    name: "DropOffMarker",
    group: "Media & location/Location",
    component: Pulse.DropOffMarker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "DurationPicker",
    group: "Molecules/Scheduling",
    component: Pulse.DurationPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { minutes: 42, onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Edit",
    group: "Organisms/Application patterns",
    component: Pulse.Edit as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Edit ride",
      fields: [{ key: "pickup", label: "Pickup", required: true }],
      defaultValues: { pickup: "Cyber Towers" },
      onSubmit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EditActions",
    group: "Media & location/Annotation",
    component: Pulse.EditActions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      canUndo: true,
      canRedo: false,
      onUndo: () => undefined,
      onRedo: () => undefined,
      onSave: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ElectonicSignature",
    group: "Organisms/Workflows",
    component: Pulse.ElectonicSignature as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { signer: "Ananya Rao", onVerify: async () => false } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ElectronicDataCapture",
    group: "Organisms/Workflows",
    component: Pulse.ElectronicDataCapture as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Ride notes",
      fields: [{ key: "pickup", label: "Pickup notes", required: true }],
      onSubmit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ElectronicSignature",
    group: "Organisms/Workflows",
    component: Pulse.ElectronicSignature as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { signer: "Ananya Rao", onVerify: async () => false } as Record<
      string,
      unknown
    >,
  },
  {
    name: "EmptyRecord",
    group: "Feedback",
    component: Pulse.EmptyRecord as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "EmptyState",
    group: "Feedback",
    component: Pulse.EmptyState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "EntityDashboard",
    group: "Organisms/Application patterns",
    component: Pulse.EntityDashboard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Morning commute",
      details: [
        { label: "Pickup", value: "Cyber Towers" },
        { label: "Destination", value: "Gachibowli" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ErrorBoundary",
    group: "Feedback",
    component: Pulse.ErrorBoundary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "ErrorState",
    group: "Feedback",
    component: Pulse.ErrorState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "ErrorSummary",
    group: "Organisms/Reusable patterns",
    component: Pulse.ErrorSummary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      errors: [
        { id: "1", message: "Pickup address is required" },
        { id: "2", message: "Choose a departure time" },
      ],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ErrorText",
    group: "Atoms/Typography",
    component: Pulse.ErrorText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "EstimatedArrivalIndicator",
    group: "Media & location/Location",
    component:
      Pulse.EstimatedArrivalIndicator as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { minutes: 42 } as Record<string, unknown>,
  },
  {
    name: "EventCard",
    group: "Molecules/Cards",
    component: Pulse.EventCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Office carpool meetup",
      description: "Meet your fellow commuters",
      date: "Tomorrow · 8:15 AM",
      status: "Scheduled",
      avatars: [{ name: "Ananya Rao" }, { name: "Arjun R." }],
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceAndAttachments",
    group: "Organisms/Workflows",
    component: Pulse.EvidenceAndAttachments as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      evidence: [],
      attachments: [],
      onEvidenceChange: () => undefined,
      onAttachmentsChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceEditor",
    group: "Organisms/Evidence",
    component: Pulse.EvidenceEditor as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        uri: sampleImage.uri,
        name: "Inspection photo",
        mimeType: "image/png",
      },
      defaultNote: "Verified on site",
      onSave: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceFloatingPanel",
    group: "Organisms/Evidence",
    component: Pulse.EvidenceFloatingPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceFlyout",
    group: "Organisms/Workflows",
    component: Pulse.EvidenceFlyout as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      files: [],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceModal",
    group: "Organisms/Evidence",
    component: Pulse.EvidenceModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "EvidencePanel",
    group: "Organisms/Evidence",
    component: Pulse.EvidencePanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "EvidenceUpload",
    group: "Organisms/Workflows",
    component: Pulse.EvidenceUpload as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { files: [], onChange: () => undefined } as Record<string, unknown>,
  },
  {
    name: "EvidenceUploadBar",
    group: "Organisms/Workflows",
    component: Pulse.EvidenceUploadBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { files: [], onChange: () => undefined } as Record<string, unknown>,
  },
  {
    name: "EvidenceUploadToolbar",
    group: "Organisms/Evidence",
    component: Pulse.EvidenceUploadToolbar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPick: () => undefined, onError: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "EvidenceUploadV2",
    group: "Organisms/Evidence",
    component: Pulse.EvidenceUploadV2 as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ExpandableContainer",
    group: "Molecules/Disclosure",
    component: Pulse.ExpandableContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      open: false,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "ExpandableList",
    group: "Molecules/Disclosure",
    component: Pulse.ExpandableList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        {
          id: "example-1",
          title: "Your upcoming commute",
          content: exampleNode,
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ExpandableText",
    group: "Atoms/Typography",
    component: Pulse.ExpandableText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "ExpandCollapse",
    group: "Molecules/Disclosure",
    component: Pulse.ExpandCollapse as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Ride details",
      children: exampleNode,
      defaultOpen: true,
    } as Record<string, unknown>,
  },
  {
    name: "ExpandCollapseSection",
    group: "Molecules/Disclosure",
    component: Pulse.ExpandCollapseSection as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Inspection details",
      description: "Optional context",
      defaultOpen: true,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "ExtendedFloatingActionButton",
    group: "Atoms/Actions",
    component:
      Pulse.ExtendedFloatingActionButton as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { label: "Offer a ride", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "FavoriteButton",
    group: "Atoms/Actions",
    component: Pulse.FavoriteButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Save ride",
      selected: false,
      onSelectedChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "FeatureIntro",
    group: "Molecules/Cards",
    component: Pulse.FeatureIntro as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      steps: [
        { title: "Find a ride", description: "Search your usual commute." },
        {
          title: "Book a seat",
          description: "Review the fare before booking.",
        },
      ],
      onClose: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Fieldset",
    group: "Molecules/Forms",
    component: Pulse.Fieldset as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "FileTypeIcon",
    group: "Media & location/Media",
    component: Pulse.FileTypeIcon as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "FileUploader",
    group: "Media & location/Media",
    component: Pulse.FileUploader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onUpload: () => undefined, onError: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "FilterBar",
    group: "Organisms/Reusable patterns",
    component: Pulse.FilterBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "done", label: "Completed" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "FilterChip",
    group: "Atoms/Identity & status",
    component: Pulse.FilterChip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Verified drivers",
      onPress: () => undefined,
      selected: true,
    } as Record<string, unknown>,
  },
  {
    name: "FilterSheet",
    group: "Molecules/Overlays",
    component: Pulse.FilterSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      options: [{ label: "Morning", value: "morning" }],
      value: ["morning"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Flex",
    group: "Layouts/Structure",
    component: Pulse.Flex as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "FloatingActionButton",
    group: "Atoms/Actions",
    component: Pulse.FloatingActionButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Offer a ride",
      icon: copyIconNode,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "FloatingMenu",
    group: "Molecules/Overlays",
    component: Pulse.FloatingMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      actions: [{ label: "Book ride", onPress: () => undefined }],
      open: false,
    } as Record<string, unknown>,
  },
  {
    name: "FloatingTabBar",
    group: "Navigation",
    component: Pulse.FloatingTabBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Flyout",
    group: "Molecules/Overlays",
    component: Pulse.Flyout as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "FlyoutErrorBoundary",
    group: "Feedback",
    component: Pulse.FlyoutErrorBoundary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "Footer",
    group: "Navigation",
    component: Pulse.Footer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "FooterActionsPanel",
    group: "Organisms/Application patterns",
    component: Pulse.FooterActionsPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      primaryLabel: "Book Ride",
      secondaryLabel: "Cancel",
      onPrimary: () => undefined,
      onSecondary: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "FormControl",
    group: "Molecules/Forms",
    component: Pulse.FormControl as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup location",
      children: exampleNode,
      required: true,
    } as Record<string, unknown>,
  },
  {
    name: "FormControlLabel",
    group: "Molecules/Forms",
    component: Pulse.FormControlLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Share ride location", control: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "FormField",
    group: "Molecules/Forms",
    component: Pulse.FormField as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      error: "Example error",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "FormGroup",
    group: "Molecules/Forms",
    component: Pulse.FormGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "FormLabel",
    group: "Atoms/Compatibility",
    component: Pulse.FormLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "FormPage",
    group: "Organisms/Application patterns",
    component: Pulse.FormPage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Ride preferences",
      fields: [
        { key: "pickup", label: "Pickup", required: true },
        { key: "note", label: "Note", multiline: true },
      ],
      defaultValues: { pickup: "Cyber Towers" },
      onSubmit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "FormSection",
    group: "Molecules/Forms",
    component: Pulse.FormSection as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "FreeflowDashboard",
    group: "Organisms/Application patterns",
    component: Pulse.FreeflowDashboard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your dashboard",
      widgets: [
        { id: "1", title: "Upcoming rides", content: exampleNode },
        { id: "2", title: "Saved routes", content: exampleNode },
      ],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "FullScreenBottomSheet",
    group: "Molecules/Overlays",
    component: Pulse.FullScreenBottomSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "FullScreenDialog",
    group: "Molecules/Overlays",
    component: Pulse.FullScreenDialog as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "FullScreenImageViewer",
    group: "Media & location/Media",
    component: Pulse.FullScreenImageViewer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      source: sampleImage,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "FullScreenOverlay",
    group: "Layouts/Surfaces",
    component: Pulse.FullScreenOverlay as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "FullscreenWidgetView",
    group: "Organisms/Application patterns",
    component: Pulse.FullscreenWidgetView as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "GestureSurface",
    group: "Molecules/Gestures",
    component: Pulse.GestureSurface as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "GlassSurface",
    group: "Layouts/Surfaces",
    component: Pulse.GlassSurface as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "GradientButton",
    group: "Atoms/Actions",
    component: Pulse.GradientButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Grid",
    group: "Layouts/Structure",
    component: Pulse.Grid as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Header",
    group: "Navigation",
    component: Pulse.Header as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute" } as Record<string, unknown>,
  },
  {
    name: "HeaderActionsPanel",
    group: "Organisms/Application patterns",
    component: Pulse.HeaderActionsPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Upcoming rides",
      actions: [{ label: "Add", onPress: () => undefined }],
    } as Record<string, unknown>,
  },
  {
    name: "Heading",
    group: "Atoms/Typography",
    component: Pulse.Heading as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "Your next ride" } as Record<string, unknown>,
  },
  {
    name: "HelperText",
    group: "Atoms/Compatibility",
    component: Pulse.HelperText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "HighlightedText",
    group: "Atoms/Typography",
    component: Pulse.HighlightedText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "Highlighter",
    group: "Atoms/Decorations",
    component: Pulse.Highlighter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { text: "Cyber Towers · Gate 2", query: "towers" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "HighLighter",
    group: "Atoms/Compatibility",
    component: Pulse.HighLighter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { text: "Cyber Towers · Gate 2", query: "towers" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "HoldToConfirmButton",
    group: "Atoms/Actions",
    component: Pulse.HoldToConfirmButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Hold to delete",
      destructive: true,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "HStack",
    group: "Layouts/Structure",
    component: Pulse.HStack as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: boxPreviewNode,
      padding: 12,
      background: "muted",
      radius: 12,
    } as Record<string, unknown>,
  },
  {
    name: "IconButton",
    group: "Atoms/Actions",
    component: Pulse.IconButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Copy plate", icon: copyIconNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "IconCatalogue",
    group: "Icons",
    component: Pulse.IconCatalogue as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "ImageAnnotator",
    group: "Media & location/Annotation",
    component: Pulse.ImageAnnotator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      defaultMarkers: [
        { id: "1", x: 0.35, y: 0.4, tool: "note", label: "Review point" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ImageCropper",
    group: "Media & location/Media",
    component: Pulse.ImageCropper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      uri: mediaSampleUri,
      imageWidth: 640,
      imageHeight: 400,
      onCrop: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ImageGallery",
    group: "Media & location/Media",
    component: Pulse.ImageGallery as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      images: [{ id: "sample", source: sampleImage, label: "Sample photo" }],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ImagePicker",
    group: "Media & location/Media",
    component: Pulse.ImagePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPick: () => undefined,
      onError: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ImageViewer",
    group: "Media & location/Media",
    component: Pulse.ImageViewer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { source: sampleImage, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "InfiniteScroll",
    group: "Molecules/Lists",
    component: Pulse.InfiniteScroll as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: { length: 1 },
      renderItem: () => exampleNode,
      children: exampleNode,
      loading: false,
      onLoadMore: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "InformationCard",
    group: "Molecules/Cards",
    component: Pulse.InformationCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "InlineAlert",
    group: "Feedback",
    component: Pulse.InlineAlert as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      message: "Your ride is ready",
      tone: "info",
      onDismiss: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "InlineEdit",
    group: "Molecules/Forms",
    component: Pulse.InlineEdit as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { defaultValue: "Cyber Towers · Gate 2" } as Record<string, unknown>,
  },
  {
    name: "InputAdornment",
    group: "Atoms/Form controls",
    component: Pulse.InputAdornment as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Inventory",
    group: "Organisms/Application patterns",
    component: Pulse.Inventory as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "KeyboardAwareContainer",
    group: "Layouts/Structure",
    component: Pulse.KeyboardAwareContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "KeyValueList",
    group: "Molecules/Lists",
    component: Pulse.KeyValueList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "base", label: "Base share", value: "₹110" },
        { id: "fee", label: "Platform & safety fee", value: "₹10" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "KPI",
    group: "Molecules/Cards",
    component: Pulse.KPI as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Completed tasks",
      value: "42",
      detail: "This month",
      trend: 12,
    } as Record<string, unknown>,
  },
  {
    name: "KPICard",
    group: "Molecules/Cards",
    component: Pulse.KPICard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      value: "sample",
      detail: "Adyar · 8:15 AM",
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "Label",
    group: "Atoms/Typography",
    component: Pulse.Label as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "Pickup location" } as Record<string, unknown>,
  },
  {
    name: "LargeTitleHeader",
    group: "Navigation",
    component: Pulse.LargeTitleHeader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute" } as Record<string, unknown>,
  },
  {
    name: "LeftNav",
    group: "Navigation",
    component: Pulse.LeftNav as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "LinearProgress",
    group: "Feedback",
    component: Pulse.LinearProgress as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Profile completion", value: 64 } as Record<
      string,
      unknown
    >,
  },
  {
    name: "LinearProgressWithLabel",
    group: "Feedback",
    component: Pulse.LinearProgressWithLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "Link",
    group: "Atoms/Typography",
    component: Pulse.Link as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: "View cancellation policy",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "LinkModal",
    group: "Organisms/Reusable patterns",
    component: Pulse.LinkModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      onSave: () => undefined,
      defaultUrl: "https://example.com",
    } as Record<string, unknown>,
  },
  {
    name: "List",
    group: "Molecules/Lists",
    component: Pulse.List as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: { length: 1 },
      renderItem: () => exampleNode,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "ListingPage",
    group: "Organisms/Application patterns",
    component: Pulse.ListingPage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "ListItem",
    group: "Molecules/Lists",
    component: Pulse.ListItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Loader",
    group: "Feedback",
    component: Pulse.Loader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Finding rides" } as Record<string, unknown>,
  },
  {
    name: "LoadingButton",
    group: "Atoms/Actions",
    component: Pulse.LoadingButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPress: () => undefined,
      loading: true,
    } as Record<string, unknown>,
  },
  {
    name: "LocationPermissionState",
    group: "Media & location/Location",
    component: Pulse.LocationPermissionState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "LocationPicker",
    group: "Media & location/Location",
    component: Pulse.LocationPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      query: "Adyar",
      results: [{ id: "1", label: "Adyar", address: "Chennai" }],
      onChange: () => undefined,
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "LocationSearch",
    group: "Media & location/Location",
    component: Pulse.LocationSearch as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      query: "Example query",
      onChange: () => undefined,
      results: [
        { id: "example-1", label: "Book ride", address: "Chennai, India" },
      ],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Login",
    group: "Organisms/Workflows",
    component: Pulse.Login as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onSubmit: async () => undefined } as Record<string, unknown>,
  },
  {
    name: "LongPressAction",
    group: "Molecules/Gestures",
    component: Pulse.LongPressAction as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onLongPress: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "MaintenanceState",
    group: "Feedback",
    component: Pulse.MaintenanceState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "MapBottomSheet",
    group: "Media & location/Location",
    component: Pulse.MapBottomSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "MapContainer",
    group: "Media & location/Location",
    component: Pulse.MapContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      adapter: { renderMap: () => exampleNode },
      markers: [
        { id: "example-1", label: "Book ride", address: "Chennai, India" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "MapControls",
    group: "Media & location/Location",
    component: Pulse.MapControls as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onZoomIn: () => undefined,
      onZoomOut: () => undefined,
      onCenter: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "MapMarker",
    group: "Media & location/Location",
    component: Pulse.MapMarker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", onPress: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Marker",
    group: "Atoms/Identity & status",
    component: Pulse.Marker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Pickup point", selected: true } as Record<string, unknown>,
  },
  {
    name: "MarkupPanel",
    group: "Media & location/Annotation",
    component: Pulse.MarkupPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      markers: [
        { id: "1", x: 0.35, y: 0.4, tool: "note", label: "Review point" },
      ],
      selected: "1",
      onSelect: () => undefined,
      onRemove: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "MarkupStage",
    group: "Media & location/Annotation",
    component: Pulse.MarkupStage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      markers: [
        { id: "1", x: 0.35, y: 0.4, tool: "note", label: "Review point" },
      ],
      selected: "1",
      onSelect: () => undefined,
      onAdd: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "MarkupTimeline",
    group: "Media & location/Annotation",
    component: Pulse.MarkupTimeline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      events: [
        {
          id: "1",
          label: "Added inspection marker",
          timestamp: "Today · 10:24 AM",
        },
        { id: "2", label: "Updated note", timestamp: "Today · 10:26 AM" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "MaskedInput",
    group: "Molecules/Forms",
    component: Pulse.MaskedInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
      format: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "MediaPreview",
    group: "Media & location/Media",
    component: Pulse.MediaPreview as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { source: sampleImage, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Menu",
    group: "Navigation",
    component: Pulse.Menu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      value: "morning",
      onChange: () => undefined,
      searchable: true,
    } as Record<string, unknown>,
  },
  {
    name: "MenuItem",
    group: "Navigation",
    component: Pulse.MenuItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Morning commute",
      value: "morning",
      description: "8:15 AM",
    } as Record<string, unknown>,
  },
  {
    name: "MetaData",
    group: "Organisms/Data",
    component: Pulse.MetaData as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { items: [{ label: "Book ride", value: "sample" }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "MobileDataCard",
    group: "Molecules/Cards",
    component: Pulse.MobileDataCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      items: [{ label: "Book ride", value: exampleNode }],
    } as Record<string, unknown>,
  },
  {
    name: "MobileDataTable",
    group: "Organisms/Data",
    component: Pulse.MobileDataTable as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { columns: ["Example columns"], rows: [["Example rows"]] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Modal",
    group: "Molecules/Overlays",
    component: Pulse.Modal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "ModalFloatingPanel",
    group: "Molecules/Overlays",
    component: Pulse.ModalFloatingPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "MonthView",
    group: "Molecules/Scheduling",
    component: Pulse.MonthView as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "MotionCollapse",
    group: "Foundations/Motion",
    component: Pulse.MotionCollapse as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { open: true, children: boxPreviewNode } as Record<string, unknown>,
  },
  {
    name: "MotionEntrance",
    group: "Foundations/Motion",
    component: Pulse.MotionEntrance as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: boxPreviewNode, transitionKey: "ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "MotionMenu",
    group: "Organisms/Application patterns",
    component: Pulse.MotionMenu as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { open: false, children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "MotionPressable",
    group: "Foundations/Motion",
    component: Pulse.MotionPressable as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      style: { padding: 12, minHeight: 48 },
    } as Record<string, unknown>,
  },
  {
    name: "MRTGrid",
    group: "Organisms/Data",
    component: Pulse.MRTGrid as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "MultiSelect",
    group: "Molecules/Forms",
    component: Pulse.MultiSelect as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      options: [{ label: "Book ride", value: "sample" }],
      value: ["sample"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NavigationBadge",
    group: "Atoms/Identity & status",
    component: Pulse.NavigationBadge as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { count: 3 } as Record<string, unknown>,
  },
  {
    name: "NavigationBar",
    group: "Navigation",
    component: Pulse.NavigationBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NavigationDrawer",
    group: "Navigation",
    component: Pulse.NavigationDrawer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      title: "Your upcoming commute",
      items: [{ id: "example-1", label: "Book ride" }],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NavigationHeader",
    group: "Navigation",
    component: Pulse.NavigationHeader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute" } as Record<string, unknown>,
  },
  {
    name: "NavigationRail",
    group: "Navigation",
    component: Pulse.NavigationRail as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NetworkStatus",
    group: "Feedback",
    component: Pulse.NetworkStatus as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { online: false } as Record<string, unknown>,
  },
  {
    name: "Notification",
    group: "Feedback",
    component: Pulse.Notification as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      message: "Your ride is ready",
      tone: "info",
      onDismiss: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NumericInput",
    group: "Molecules/Forms",
    component: Pulse.NumericInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "NumericText",
    group: "Atoms/Typography",
    component: Pulse.NumericText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "6:30 PM" } as Record<string, unknown>,
  },
  {
    name: "OfflineState",
    group: "Feedback",
    component: Pulse.OfflineState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "OTPInput",
    group: "Molecules/Forms",
    component: Pulse.OTPInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Verification code",
      value: "482",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Overlay",
    group: "Layouts/Surfaces",
    component: Pulse.Overlay as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "PageBodyContentPanel",
    group: "Layouts/Structure",
    component: Pulse.PageBodyContentPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "PageNotFound",
    group: "Feedback",
    component: Pulse.PageNotFound as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "Pagination",
    group: "Organisms/Data",
    component: Pulse.Pagination as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { totalCount: 28, pageSize: 10 } as Record<string, unknown>,
  },
  {
    name: "Paragraph",
    group: "Atoms/Typography",
    component: Pulse.Paragraph as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "PasswordInput",
    group: "Molecules/Forms",
    component: Pulse.PasswordInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Password",
      value: "commute-2027",
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PermissionState",
    group: "Feedback",
    component: Pulse.PermissionState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "PhoneNumber",
    group: "Molecules/Forms",
    component: Pulse.PhoneNumber as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "PhoneNumberInput",
    group: "Molecules/Forms",
    component: Pulse.PhoneNumberInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "PhotoGallery",
    group: "Media & location/Media",
    component: Pulse.PhotoGallery as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      images: [{ id: "sample", source: sampleImage, label: "Sample photo" }],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PickupMarker",
    group: "Media & location/Location",
    component: Pulse.PickupMarker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "PinchToZoom",
    group: "Media & location/Media",
    component: Pulse.PinchToZoom as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      source: { uri: mediaSampleUri },
      height: 160,
      onScaleChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PINInput",
    group: "Molecules/Forms",
    component: Pulse.PINInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup PIN",
      value: "48",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Popover",
    group: "Molecules/Overlays",
    component: Pulse.Popover as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Popper",
    group: "Molecules/Overlays",
    component: Pulse.Popper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "Portal",
    group: "Layouts/Surfaces",
    component: Pulse.Portal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "PressableSurface",
    group: "Molecules/Gestures",
    component: Pulse.PressableSurface as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onPress: () => undefined,
      label: "Book ride",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "Profile",
    group: "Organisms/Application patterns",
    component: Pulse.Profile as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      subtitle: "ORRB member",
      details: [{ label: "Preferred pickup", value: "Cyber Towers" }],
      onEdit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ProfilePhotoPicker",
    group: "Media & location/Media",
    component: Pulse.ProfilePhotoPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPick: () => undefined,
      onError: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Progressbar",
    group: "Feedback",
    component: Pulse.Progressbar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride", tone: "info" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ProgressbarWithLabel",
    group: "Feedback",
    component: Pulse.ProgressbarWithLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "ProgressCard",
    group: "Molecules/Cards",
    component: Pulse.ProgressCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", value: 50 } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ProgressStepper",
    group: "Navigation",
    component: Pulse.ProgressStepper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { steps: ["Example steps"], current: 1 } as Record<string, unknown>,
  },
  {
    name: "PullToRefresh",
    group: "Feedback",
    component: Pulse.PullToRefresh as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      refreshing: false,
      onRefresh: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "PulseNativeThemeProvider",
    group: "Foundations/Theme",
    component: Pulse.PulseNativeThemeProvider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "PulseThemeProvider",
    group: "Foundations/Theme",
    component: Pulse.PulseThemeProvider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: themePreviewNode,
      themeFamily: "obsidian",
      colorMode: "dark",
      surface: "fill",
      transition: "fade",
    } as Record<string, unknown>,
  },
  {
    name: "Radio",
    group: "Atoms/Compatibility",
    component: Pulse.Radio as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Morning commute",
      description: "Leaves at 8:15 AM",
      checked: false,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RadioButton",
    group: "Atoms/Form controls",
    component: Pulse.RadioButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Morning commute",
      description: "Leaves at 8:15 AM",
      checked: false,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RadioCard",
    group: "Molecules/Forms",
    component: Pulse.RadioCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      checked: false,
      onChange: () => undefined,
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "RadioGroup",
    group: "Molecules/Forms",
    component: Pulse.RadioGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RangeSlider",
    group: "Atoms/Form controls",
    component: Pulse.RangeSlider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Fare per seat",
      value: [80, 220],
      min: 0,
      max: 400,
      step: 10,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RatingDisplay",
    group: "Organisms/Application patterns",
    component: Pulse.RatingDisplay as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 4.8, count: 126 } as Record<string, unknown>,
  },
  {
    name: "RatingInput",
    group: "Atoms/Form controls",
    component: Pulse.RatingInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 3, onChange: () => undefined } as Record<string, unknown>,
  },
  {
    name: "RecurrenceSelector",
    group: "Molecules/Scheduling",
    component: Pulse.RecurrenceSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: [50], onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Region",
    group: "Layouts/Structure",
    component: Pulse.Region as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "ReorderableList",
    group: "Molecules/Lists",
    component: Pulse.ReorderableList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "ride-1", label: "Morning ride" },
        { id: "ride-2", label: "Evening ride" },
      ],
      onChange: () => undefined,
      renderItem: () => exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "RequestAccess",
    group: "Organisms/Reusable patterns",
    component: Pulse.RequestAccess as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      resource: "the maintenance report",
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ResponsiveContainer",
    group: "Layouts/Structure",
    component: Pulse.ResponsiveContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "RetryState",
    group: "Feedback",
    component: Pulse.RetryState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "RichTextEditor",
    group: "Organisms/Workflows",
    component: Pulse.RichTextEditor as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      defaultValue: [
        { type: "heading", text: "Pickup instructions" },
        { type: "paragraph", text: "Meet near the security booth." },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "RichTextViewer",
    group: "Media & location/Media",
    component: Pulse.RichTextViewer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      blocks: [{ type: "heading", text: "Your ride is ready" }],
    } as Record<string, unknown>,
  },
  {
    name: "RolesAndUser",
    group: "Organisms/Workflows",
    component: Pulse.RolesAndUser as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      users: [{ id: "1", name: "Ananya Rao", role: "passenger" }],
      roles: [
        { label: "Passenger", value: "passenger" },
        { label: "Driver", value: "driver" },
      ],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RoutePolyline",
    group: "Media & location/Location",
    component: Pulse.RoutePolyline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      coordinates: [{ latitude: 13, longitude: 80.25 }],
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "RoutePreview",
    group: "Media & location/Location",
    component: Pulse.RoutePreview as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      origin: "Adyar",
      destination: "Porur",
      coordinates: [{ latitude: 13, longitude: 80.25 }],
    } as Record<string, unknown>,
  },
  {
    name: "RouteSummary",
    group: "Media & location/Location",
    component: Pulse.RouteSummary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      origin: "Cyber Towers · Gate 2",
      destination: "Gachibowli · Main gate",
      km: 8.4,
      minutes: 35,
    } as Record<string, unknown>,
  },
  {
    name: "Row",
    group: "Layouts/Structure",
    component: Pulse.Row as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "RowTools",
    group: "Organisms/Reusable patterns",
    component: Pulse.RowTools as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      actions: [
        { id: "edit", label: "Edit" },
        { id: "archive", label: "Archive" },
        { id: "delete", label: "Delete", destructive: true },
      ],
      onAction: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SafeAreaContainer",
    group: "Layouts/Structure",
    component: Pulse.SafeAreaContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "SavedLocationCard",
    group: "Media & location/Location",
    component: Pulse.SavedLocationCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      place: { id: "example-1", label: "Book ride", address: "Chennai, India" },
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ScheduleCard",
    group: "Molecules/Scheduling",
    component: Pulse.ScheduleCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      date: "2027-01-04",
      detail: "Adyar · 8:15 AM",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ScheduleTimeline",
    group: "Molecules/Scheduling",
    component: Pulse.ScheduleTimeline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [{ id: "example-1", title: "Your upcoming commute" }],
    } as Record<string, unknown>,
  },
  {
    name: "Screen",
    group: "Layouts/Structure",
    component: Pulse.Screen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "ScreenContainer",
    group: "Layouts/Structure",
    component: Pulse.ScreenContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "ScreenshotModal",
    group: "Media & location/Capture",
    component: Pulse.ScreenshotModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      onCapture: () => undefined,
      onStop: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ScreenshotOptions",
    group: "Media & location/Capture",
    component: Pulse.ScreenshotOptions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "ScreenshotToolbarActions",
    group: "Media & location/Capture",
    component: Pulse.ScreenshotToolbarActions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onCapture: () => undefined, onCancel: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ScreenTransition",
    group: "Foundations/Motion",
    component: Pulse.ScreenTransition as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "ScrollableTabs",
    group: "Navigation",
    component: Pulse.ScrollableTabs as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ScrollContainer",
    group: "Layouts/Structure",
    component: Pulse.ScrollContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Search",
    group: "Molecules/Forms",
    component: Pulse.Search as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onChange: () => undefined,
      onPress: () => undefined,
      value: "sample",
      label: "Book ride",
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "SearchInput",
    group: "Molecules/Forms",
    component: Pulse.SearchInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      placeholder: "Search rides",
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Section",
    group: "Layouts/Structure",
    component: Pulse.Section as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SectionCard",
    group: "Molecules/Cards",
    component: Pulse.SectionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      selected: false,
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "SectionList",
    group: "Molecules/Lists",
    component: Pulse.SectionList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      sections: [
        { title: "Rides", data: [{ id: "ride", label: "Morning ride" }] },
      ],
      renderItem: () => exampleNode,
      keyExtractor: (_item: unknown, index: number) => String(index),
    } as Record<string, unknown>,
  },
  {
    name: "SegmentedControl",
    group: "Molecules/Forms",
    component: Pulse.SegmentedControl as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Collapsed", value: "collapsed" },
        { label: "Expanded", value: "expanded" },
        { label: "Active trip", value: "active" },
      ],
      value: "expanded",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Select",
    group: "Molecules/Forms",
    component: Pulse.Select as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SelectionCard",
    group: "Molecules/Cards",
    component: Pulse.SelectionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      selected: false,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SelectionSheet",
    group: "Molecules/Overlays",
    component: Pulse.SelectionSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      options: [{ label: "Morning", value: "morning" }],
      value: "morning",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SelectWithActionButton",
    group: "Molecules/Forms",
    component: Pulse.SelectWithActionButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SelectWithCRUD",
    group: "Organisms/Data",
    component: Pulse.SelectWithCRUD as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      label: "Commute",
      value: "morning",
      onChange: () => undefined,
      onAddNew: () => undefined,
      onEdit: () => undefined,
      onDelete: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SelectWithDataGrid",
    group: "Organisms/Data",
    component: Pulse.SelectWithDataGrid as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ...{
        columns: [
          { key: "route", label: "Route" },
          { key: "seats", label: "Seats" },
        ],
        rows: [
          { id: "am", route: "Cyber Towers", seats: 2 },
          { id: "pm", route: "Gachibowli", seats: 3 },
        ],
      },
      value: [],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ShareButton",
    group: "Atoms/Actions",
    component: Pulse.ShareButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Share ride", message: "Your ride is ready" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Shimmer",
    group: "Feedback",
    component: Pulse.Shimmer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "SideNav",
    group: "Navigation",
    component: Pulse.SideNav as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { label: "Home", value: "home" },
        { label: "Rides", value: "rides" },
      ],
      value: "home",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SidePanel",
    group: "Organisms/Application patterns",
    component: Pulse.SidePanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "Skeleton",
    group: "Feedback",
    component: Pulse.Skeleton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { height: 72, loading: true, children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Slider",
    group: "Atoms/Form controls",
    component: Pulse.Slider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Detour distance",
      value: 4,
      min: 0,
      max: 10,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SliderWithLabel",
    group: "Molecules/Forms",
    component: Pulse.SliderWithLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      value: 50,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SmartCapture",
    group: "Organisms/Workflows",
    component: Pulse.SmartCapture as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onCapture: () => undefined, onError: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Snackbar",
    group: "Feedback",
    component: Pulse.Snackbar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      message: "Your ride is ready",
      actionLabel: "Continue",
      onAction: () => undefined,
      onDismiss: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SnapshotModal",
    group: "Media & location/Capture",
    component: Pulse.SnapshotModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      onCapture: () => undefined,
      onError: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Spacer",
    group: "Layouts/Structure",
    component: Pulse.Spacer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "SplitButton",
    group: "Molecules/Actions",
    component: Pulse.SplitButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      onPress: () => undefined,
      actions: [{ label: "Book ride", onPress: () => undefined }],
    } as Record<string, unknown>,
  },
  {
    name: "Stack",
    group: "Layouts/Structure",
    component: Pulse.Stack as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: boxPreviewNode,
      padding: 12,
      background: "muted",
      radius: 12,
    } as Record<string, unknown>,
  },
  {
    name: "StatisticCard",
    group: "Molecules/Cards",
    component: Pulse.StatisticCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      value: "sample",
      detail: "Adyar · 8:15 AM",
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "Status",
    group: "Atoms/Identity & status",
    component: Pulse.Status as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Completed", tone: "success" } as Record<string, unknown>,
  },
  {
    name: "StatusBadge",
    group: "Atoms/Identity & status",
    component: Pulse.StatusBadge as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Confirmed", status: "active" } as Record<string, unknown>,
  },
  {
    name: "StatusCard",
    group: "Molecules/Cards",
    component: Pulse.StatusCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      status: "Confirmed",
      tone: "info",
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "StatusChip",
    group: "Atoms/Identity & status",
    component: Pulse.StatusChip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "On the way", tone: "info" } as Record<string, unknown>,
  },
  {
    name: "StatusFilterBar",
    group: "Organisms/Data",
    component: Pulse.StatusFilterBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "active", label: "Active", count: 3 },
        { id: "completed", label: "Completed", count: 8 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "StatusFilterTogglePanel",
    group: "Organisms/Application patterns",
    component: Pulse.StatusFilterTogglePanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { items: [{ id: "example-1", label: "Book ride" }] } as Record<
      string,
      unknown
    >,
  },
  {
    name: "StatusIndicator",
    group: "Atoms/Identity & status",
    component: Pulse.StatusIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Driver arriving", tone: "success" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Stepper",
    group: "Navigation",
    component: Pulse.Stepper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { steps: ["Example steps"], current: 1 } as Record<string, unknown>,
  },
  {
    name: "StepperHeaderPanel",
    group: "Organisms/Application patterns",
    component: Pulse.StepperHeaderPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Booking",
      steps: ["Select ride", "Review fare", "Confirm"],
      current: 1,
    } as Record<string, unknown>,
  },
  {
    name: "StepperInput",
    group: "Molecules/Forms",
    component: Pulse.StepperInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: 50,
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "StickyContainer",
    group: "Layouts/Structure",
    component: Pulse.StickyContainer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { header: exampleNode, children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "StickyFooter",
    group: "Navigation",
    component: Pulse.StickyFooter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "StickyHeader",
    group: "Navigation",
    component: Pulse.StickyHeader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "StyledButtonGroup",
    group: "Molecules/Actions",
    component: Pulse.StyledButtonGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "SuccessState",
    group: "Feedback",
    component: Pulse.SuccessState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "SuggestionGroup",
    group: "Molecules/Lists",
    component: Pulse.SuggestionGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Pickup suggestions",
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SuggestionItem",
    group: "Molecules/Lists",
    component: Pulse.SuggestionItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Cyber Towers",
      value: "cyber",
      description: "Gate 2",
    } as Record<string, unknown>,
  },
  {
    name: "SummaryCard",
    group: "Molecules/Cards",
    component: Pulse.SummaryCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "Surface",
    group: "Layouts/Surfaces",
    component: Pulse.Surface as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: boxPreviewNode, gap: 8 } as Record<string, unknown>,
  },
  {
    name: "SwipeableCard",
    group: "Molecules/Gestures",
    component: Pulse.SwipeableCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      actionLabel: "Continue",
      onAction: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SwipeableCarousel",
    group: "Media & location/Media",
    component: Pulse.SwipeableCarousel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { pageWidth: 1, children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "SwipeableListItem",
    group: "Molecules/Gestures",
    component: Pulse.SwipeableListItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      actionLabel: "Continue",
      onAction: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SwipeableRow",
    group: "Molecules/Gestures",
    component: Pulse.SwipeableRow as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      actionLabel: "Continue",
      onAction: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SwipeAction",
    group: "Molecules/Gestures",
    component: Pulse.SwipeAction as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      actionLabel: "Continue",
      onAction: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SwipeToConfirm",
    group: "Molecules/Gestures",
    component: Pulse.SwipeToConfirm as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", onConfirm: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "Switch",
    group: "Atoms/Form controls",
    component: Pulse.Switch as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Ride reminders",
      description: "Notify me before pickup",
      checked: false,
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SwitchWithLabel",
    group: "Molecules/Forms",
    component: Pulse.SwitchWithLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      checked: false,
      onChange: () => undefined,
      description: "Pickup near the main entrance",
    } as Record<string, unknown>,
  },
  {
    name: "Tab",
    group: "Navigation",
    component: Pulse.Tab as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      selected: false,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Table",
    group: "Organisms/Data",
    component: Pulse.Table as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      columns: [
        { key: "route", label: "Route" },
        { key: "seats", label: "Seats" },
      ],
      rows: [
        { id: "am", route: "Cyber Towers", seats: 2 },
        { id: "pm", route: "Gachibowli", seats: 3 },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "Tabs",
    group: "Navigation",
    component: Pulse.Tabs as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "TabsStatusFilterPanel",
    group: "Organisms/Application patterns",
    component: Pulse.TabsStatusFilterPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      tabs: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      value: "morning",
      onChange: () => undefined,
      filters: [{ id: "active", label: "Active", count: 2 }],
    } as Record<string, unknown>,
  },
  {
    name: "TabView",
    group: "Navigation",
    component: Pulse.TabView as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
      render: () => exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "TagInput",
    group: "Organisms/Reusable patterns",
    component: Pulse.TagInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      defaultValue: ["Daily commute", "Shared ride"],
      maxTags: 5,
    } as Record<string, unknown>,
  },
  {
    name: "TallyCounter",
    group: "Molecules/Actions",
    component: Pulse.TallyCounter as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: 50,
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "TaskList",
    group: "Organisms/Workflows",
    component: Pulse.TaskList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        { id: "1", title: "Confirm pickup", done: false },
        { id: "2", title: "Review ride fare", done: true },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "TaskListItem",
    group: "Organisms/Reusable patterns",
    component: Pulse.TaskListItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      item: { id: "1", title: "Review inspection", done: false },
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "TaskSwitcher",
    group: "Organisms/Reusable patterns",
    component: Pulse.TaskSwitcher as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      tasks: [
        { id: "1", title: "Review inspection", detail: "Due today" },
        { id: "2", title: "Approve schedule", detail: "Due tomorrow" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "Taxonomy",
    group: "Organisms/Application patterns",
    component: Pulse.Taxonomy as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        {
          id: "1",
          label: "Saved rides",
          children: [{ id: "2", label: "Office" }],
        },
      ],
      defaultExpandedItems: ["1"],
    } as Record<string, unknown>,
  },
  {
    name: "Text",
    group: "Atoms/Typography",
    component: Pulse.Text as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: "Your morning commute" } as Record<string, unknown>,
  },
  {
    name: "TextArea",
    group: "Atoms/Form controls",
    component: Pulse.TextArea as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup note",
      value: "Meet near the security booth.",
      placeholder: "Add a note",
      maxLength: 120,
      showCount: true,
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Textbox",
    group: "Atoms/Compatibility",
    component: Pulse.Textbox as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup location",
      value: "Cyber Towers",
      placeholder: "Enter a location",
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "TextField",
    group: "Atoms/Form controls",
    component: Pulse.TextField as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup location",
      value: "Cyber Towers",
      placeholder: "Enter a location",
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "TextInput",
    group: "Atoms/Form controls",
    component: Pulse.TextInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup location",
      value: "Cyber Towers",
      placeholder: "Enter a location",
      onChangeText: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ThemeProvider",
    group: "Foundations/Theme",
    component: Pulse.ThemeProvider as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "Timeline",
    group: "Molecules/Lists",
    component: Pulse.Timeline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [{ id: "example-1", title: "Your upcoming commute" }],
    } as Record<string, unknown>,
  },
  {
    name: "TimePicker",
    group: "Molecules/Scheduling",
    component: Pulse.TimePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "TimeRangePicker",
    group: "Molecules/Scheduling",
    component: Pulse.TimeRangePicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      start: new Date("2027-01-04T08:15:00"),
      end: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "TimeSlotPicker",
    group: "Molecules/Scheduling",
    component: Pulse.TimeSlotPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      slots: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Toast",
    group: "Feedback",
    component: Pulse.Toast as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      message: "Your ride is ready",
      onDismiss: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "ToggleButton",
    group: "Atoms/Actions",
    component: Pulse.ToggleButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Weekdays",
      onPress: () => undefined,
      selected: true,
    } as Record<string, unknown>,
  },
  {
    name: "ToggleButtonGroup",
    group: "Molecules/Actions",
    component: Pulse.ToggleButtonGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ value: "sample", label: "Book ride" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ToolPicker",
    group: "Media & location/Annotation",
    component: Pulse.ToolPicker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "Tooltip",
    group: "Molecules/Overlays",
    component: Pulse.Tooltip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "TransferList",
    group: "Organisms/Data",
    component: Pulse.TransferList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      defaultValue: ["evening"],
    } as Record<string, unknown>,
  },
  {
    name: "TransferTasks",
    group: "Organisms/Workflows",
    component: Pulse.TransferTasks as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [
        { label: "Morning commute", value: "morning" },
        { label: "Evening commute", value: "evening" },
      ],
      defaultValue: ["evening"],
    } as Record<string, unknown>,
  },
  {
    name: "TreeView",
    group: "Organisms/Data",
    component: Pulse.TreeView as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        {
          id: "routes",
          label: "Saved routes",
          children: [
            { id: "morning", label: "Morning ride" },
            { id: "evening", label: "Evening ride" },
          ],
        },
        { id: "work", label: "Office locations" },
      ],
      defaultExpandedItems: ["routes"],
    } as Record<string, unknown>,
  },
  {
    name: "TreeViewNodeTooltip",
    group: "Organisms/Reusable patterns",
    component: Pulse.TreeViewNodeTooltip as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Inspection reports",
      description: "3 records",
      path: ["Quality", "Site A"],
    } as Record<string, unknown>,
  },
  {
    name: "TruncatedText",
    group: "Atoms/Typography",
    component: Pulse.TruncatedText as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "Typography",
    group: "Atoms/Compatibility",
    component: Pulse.Typography as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "UpdateAvailableState",
    group: "Feedback",
    component: Pulse.UpdateAvailableState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "UploadAttachmentModal",
    group: "Organisms/Evidence",
    component: Pulse.UploadAttachmentModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      defaultFiles: [
        {
          uri: sampleImage.uri,
          name: "Inspection photo",
          mimeType: "image/png",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "UploadFileList",
    group: "Media & location/Media",
    component: Pulse.UploadFileList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      files: [
        {
          name: "Journey notes.txt",
          uri: "https://example.invalid/notes.txt",
          mimeType: "text/plain",
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "UploadProgress",
    group: "Feedback",
    component: Pulse.UploadProgress as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 50, label: "Book ride", tone: "info" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ValidationMessage",
    group: "Molecules/Forms",
    component: Pulse.ValidationMessage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      children: exampleNode,
      onPress: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "VersionCard",
    group: "Molecules/Cards",
    component: Pulse.VersionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      version: "0.4.0",
      title: "Pulse",
      description: "Mobile experience updates",
      current: true,
    } as Record<string, unknown>,
  },
  {
    name: "VideoModal",
    group: "Media & location/Capture",
    component: Pulse.VideoModal as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      onCapture: () => undefined,
      onStop: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "VideoOptions",
    group: "Media & location/Capture",
    component: Pulse.VideoOptions as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "VideoPreview",
    group: "Media & location/Media",
    component: Pulse.VideoPreview as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { source: null, title: "Video preview" } as Record<string, unknown>,
  },
  {
    name: "View",
    group: "Layouts/Structure",
    component: Pulse.View as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "VirtualizedList",
    group: "Molecules/Lists",
    component: Pulse.VirtualizedList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      data: { length: 1 },
      renderItem: () => exampleNode,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "VStack",
    group: "Layouts/Structure",
    component: Pulse.VStack as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { children: exampleNode } as Record<string, unknown>,
  },
  {
    name: "WarningState",
    group: "Feedback",
    component: Pulse.WarningState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      description: "Pickup near the main entrance",
      onAction: () => undefined,
      tone: "info",
    } as Record<string, unknown>,
  },
  {
    name: "WaypointMarker",
    group: "Media & location/Location",
    component: Pulse.WaypointMarker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "WeekdaySelector",
    group: "Molecules/Scheduling",
    component: Pulse.WeekdaySelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: [50], onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "WeekView",
    group: "Molecules/Scheduling",
    component: Pulse.WeekView as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "Workflow",
    group: "Organisms/Workflows",
    component: Pulse.Workflow as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      steps: ["Review", "Confirm", "Complete"],
      current: 0,
      onChange: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "WorkspaceCard",
    group: "Molecules/Cards",
    component: Pulse.WorkspaceCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Office commute",
      description: "Manage your regular rides",
      status: "Active",
      onOpen: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "WrapperLabel",
    group: "Atoms/Compatibility",
    component: Pulse.WrapperLabel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Pickup location",
      children: exampleNode,
      required: true,
    } as Record<string, unknown>,
  },
  {
    name: "ZoomableImage",
    group: "Media & location/Media",
    component: Pulse.ZoomableImage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { source: sampleImage, label: "Book ride" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "ZoomControl",
    group: "Molecules/Actions",
    component: Pulse.ZoomControl as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { defaultValue: 100 } as Record<string, unknown>,
  },
  {
    name: "ZoomControls",
    group: "Media & location/Annotation",
    component: Pulse.ZoomControls as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "ZoomSelect",
    group: "Molecules/Actions",
    component: Pulse.ZoomSelect as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 100, onChange: () => undefined } as Record<string, unknown>,
  },
  {
    name: "ActiveRideScreen",
    group: "Templates",
    component: Rides.ActiveRideScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      steps: [
        { id: "1", title: "Pickup", description: "Adyar", status: "complete" },
      ],
      pin: "1234",
      onEmergency: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "AppearanceSettingsScreen",
    group: "Templates",
    component: Rides.AppearanceSettingsScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      mode: "Example mode",
      onMode: () => undefined,
      style: "Example style",
      onStyle: () => undefined,
      reduceMotion: false,
      onReduceMotion: () => undefined,
      reduceTransparency: false,
      onReduceTransparency: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "BlockUserConfirmation",
    group: "Domain components/Ride management",
    component: Rides.BlockUserConfirmation as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      open: false,
      onClose: () => undefined,
      onConfirm: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "BookingConfirmationScreen",
    group: "Templates",
    component:
      Rides.BookingConfirmationScreen as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: {
      ride: {
        id: "example-1",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 42,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya Rao" },
        status: "Confirmed",
      },
      onDone: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ChangePickupPINSheet",
    group: "Domain components/Safety & verification",
    component: Rides.ChangePickupPINSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      onSave: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ChatBubble",
    group: "Domain components/Ride management",
    component: Rides.ChatBubble as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { message: "Your ride is ready" } as Record<string, unknown>,
  },
  {
    name: "ChatComposer",
    group: "Domain components/Ride management",
    component: Rides.ChatComposer as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onSend: () => undefined } as Record<string, unknown>,
  },
  {
    name: "ChatScreen",
    group: "Templates",
    component: Rides.ChatScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      messages: [{ id: "example-1", message: "Your ride is ready" }],
      onSend: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CommentCard",
    group: "Domain components/Ride management",
    component: Rides.CommentCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      author: "Example author",
      message: "Your ride is ready",
      time: "Example time",
    } as Record<string, unknown>,
  },
  {
    name: "CommutePreferenceCard",
    group: "Domain components/Scheduling",
    component: Rides.CommutePreferenceCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: ["sample"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CommuteScheduleCard",
    group: "Domain components/Scheduling",
    component: Rides.CommuteScheduleCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      schedule: "Example schedule",
    } as Record<string, unknown>,
  },
  {
    name: "ContactActionSheet",
    group: "Domain components/Communication",
    component: Rides.ContactActionSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      name: "Ananya Rao",
    } as Record<string, unknown>,
  },
  {
    name: "ConversationListItem",
    group: "Domain components/Communication",
    component: Rides.ConversationListItem as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      preview: "Example preview",
      unread: 1,
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "CoRiderPrivacyPanel",
    group: "Domain components/Safety & verification",
    component: Rides.CoRiderPrivacyPanel as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      seats: 2,
      bookedSeats: 1,
      comfortNote: "Quiet commute preferred.",
      optedIn: true,
    } as Record<string, unknown>,
  },
  {
    name: "CostSharingCard",
    group: "Domain components/Fares & payments",
    component: Rides.CostSharingCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 85, seats: 3 } as Record<string, unknown>,
  },
  {
    name: "CostSharingScreen",
    group: "Templates",
    component: Rides.CostSharingScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      lines: [{ label: "Book ride", amount: 85 }],
      total: 170,
    } as Record<string, unknown>,
  },
  {
    name: "DriverDashboardScreen",
    group: "Templates",
    component: Rides.DriverDashboardScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      rides: [
        {
          id: "demo",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 40,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya", rating: 4.8, verified: true },
          vehicle: "Hyundai i20",
          status: "Confirmed",
          matchPercent: 94,
        },
      ],
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DriverPassengerModeSelector",
    group: "Domain components/Ride management",
    component:
      Rides.DriverPassengerModeSelector as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { value: "driver", onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "DriverProfileCard",
    group: "Domain components/People & vehicles",
    component: Rides.DriverProfileCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      rating: 4.5,
      verified: false,
      detail: "Adyar · 8:15 AM",
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "DriverRatingCard",
    group: "Domain components/People & vehicles",
    component: Rides.DriverRatingCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { rating: 4.5, count: 3 } as Record<string, unknown>,
  },
  {
    name: "DriverReliabilityStats",
    group: "Domain components/People & vehicles",
    component: Rides.DriverReliabilityStats as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { completed: 126, onTimePercent: 98, cancellations: 0 } as Record<
      string,
      unknown
    >,
  },
  {
    name: "DropOffPointCard",
    group: "Domain components/Discovery & routes",
    component: Rides.DropOffPointCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      address: "Chennai, India",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EmergencyActionButton",
    group: "Domain components/Safety & verification",
    component: Rides.EmergencyActionButton as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onPress: () => undefined } as Record<string, unknown>,
  },
  {
    name: "ErrorScreen",
    group: "Templates",
    component: Rides.ErrorScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      message: "Your ride is ready",
      onRetry: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "EstimatedSavingsCard",
    group: "Domain components/Fares & payments",
    component: Rides.EstimatedSavingsCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 85 } as Record<string, unknown>,
  },
  {
    name: "ExpenseSplitCard",
    group: "Domain components/Fares & payments",
    component: Rides.ExpenseSplitCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 85, seats: 3 } as Record<string, unknown>,
  },
  {
    name: "FareBreakdown",
    group: "Domain components/Fares & payments",
    component: Rides.FareBreakdown as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      lines: [
        { label: "Fuel", amount: 70 },
        { label: "Tolls", amount: 15 },
      ],
      total: 85,
    } as Record<string, unknown>,
  },
  {
    name: "GroupMemberCard",
    group: "Domain components/Ride management",
    component: Rides.GroupMemberCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "Ananya Rao", detail: "Adyar · 8:15 AM" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "HomeScreen",
    group: "Templates",
    component: Rides.HomeScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      mode: "driver",
      onModeChange: () => undefined,
      origin: "Adyar",
      destination: "Porur",
      onOriginChange: () => undefined,
      onDestinationChange: () => undefined,
      onSearch: () => undefined,
      rides: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 42,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya Rao" },
        },
      ],
      onRide: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "IdentityVerificationStatus",
    group: "Domain components/Safety & verification",
    component:
      Rides.IdentityVerificationStatus as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { verified: true } as Record<string, unknown>,
  },
  {
    name: "LoginScreen",
    group: "Templates",
    component: Rides.LoginScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      phone: "+919876543210",
      onPhoneChange: () => undefined,
      onContinue: () => undefined,
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "MaskedRegistrationCopy",
    group: "Domain components/Safety & verification",
    component: Rides.MaskedRegistrationCopy as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { registration: "TS 09 •• 4821" } as Record<string, unknown>,
  },
  {
    name: "MentionInput",
    group: "Domain components/Communication",
    component: Rides.MentionInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: "sample",
      onChange: () => undefined,
      suggestions: [{ id: "example-1", name: "Ananya Rao" }],
    } as Record<string, unknown>,
  },
  {
    name: "MessageAttachment",
    group: "Domain components/Communication",
    component: Rides.MessageAttachment as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        name: "Ananya Rao",
        uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
      },
    } as Record<string, unknown>,
  },
  {
    name: "MessageStatus",
    group: "Domain components/Communication",
    component: Rides.MessageStatus as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { status: "Confirmed" } as Record<string, unknown>,
  },
  {
    name: "NearbyRideCard",
    group: "Domain components/Discovery & routes",
    component: Rides.NearbyRideCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      onView: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NotificationCard",
    group: "Domain components/Communication",
    component: Rides.NotificationCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      message: "Your ride is ready",
      time: "Example time",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NotificationCenterScreen",
    group: "Templates",
    component: Rides.NotificationCenterScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      notifications: [
        {
          id: "example-1",
          title: "Your upcoming commute",
          message: "Your ride is ready",
          time: "Example time",
        },
      ],
      onOpen: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "NotificationGroup",
    group: "Domain components/Communication",
    component: Rides.NotificationGroup as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "OfflineScreen",
    group: "Templates",
    component: Rides.OfflineScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onRetry: () => undefined } as Record<string, unknown>,
  },
  {
    name: "OnboardingScreen",
    group: "Templates",
    component: Rides.OnboardingScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      pages: [
        {
          title: "Your upcoming commute",
          description: "Pickup near the main entrance",
        },
      ],
      index: 0,
      onNext: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "OrganizationVerificationBadge",
    group: "Domain components/Safety & verification",
    component:
      Rides.OrganizationVerificationBadge as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { name: "ORRB Corporate", status: "verified" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "OTPVerificationScreen",
    group: "Templates",
    component: Rides.OTPVerificationScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      phone: "+919876543210",
      code: "Example code",
      onChange: () => undefined,
      onVerify: () => undefined,
      onResend: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PassengerDashboardScreen",
    group: "Templates",
    component: Rides.PassengerDashboardScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      rides: [
        {
          id: "demo",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 40,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya", rating: 4.8, verified: true },
          vehicle: "Hyundai i20",
          status: "Confirmed",
          matchPercent: 94,
        },
      ],
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PassengerList",
    group: "Domain components/Ride management",
    component: Rides.PassengerList as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { passengers: [{ name: "Ananya Rao" }] } as Record<string, unknown>,
  },
  {
    name: "PassengerProfileCard",
    group: "Domain components/People & vehicles",
    component: Rides.PassengerProfileCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      rating: 4.8,
      verified: true,
      detail: "ORRB member",
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PassengerRatingCard",
    group: "Domain components/People & vehicles",
    component: Rides.PassengerRatingCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { rating: 4.5, count: 3 } as Record<string, unknown>,
  },
  {
    name: "PassengerRequestCard",
    group: "Domain components/Ride management",
    component: Rides.PassengerRequestCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya",
      origin: "Adyar",
      destination: "Porur",
      departure: "Tomorrow",
      seats: 1,
      onAccept: () => undefined,
      onDecline: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PassengerSeatSelector",
    group: "Domain components/Ride management",
    component: Rides.PassengerSeatSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: 1, max: 2, onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "PaymentMethodCard",
    group: "Domain components/Fares & payments",
    component: Rides.PaymentMethodCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", detail: "Adyar · 8:15 AM" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "PaymentStatus",
    group: "Domain components/Fares & payments",
    component: Rides.PaymentStatus as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { status: "Confirmed", tone: "info" } as Record<string, unknown>,
  },
  {
    name: "PaymentSummary",
    group: "Domain components/Fares & payments",
    component: Rides.PaymentSummary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      lines: [
        { label: "Fuel", amount: 70 },
        { label: "Tolls", amount: 15 },
      ],
      total: 85,
    } as Record<string, unknown>,
  },
  {
    name: "PerSeatCost",
    group: "Domain components/Fares & payments",
    component: Rides.PerSeatCost as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 85 } as Record<string, unknown>,
  },
  {
    name: "PhoneVerificationScreen",
    group: "Templates",
    component: Rides.PhoneVerificationScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      phone: "+919876543210",
      onPhoneChange: () => undefined,
      onContinue: () => undefined,
      error: "Example error",
    } as Record<string, unknown>,
  },
  {
    name: "PickupPINDisplay",
    group: "Domain components/Safety & verification",
    component: Rides.PickupPINDisplay as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { pin: "Example pin" } as Record<string, unknown>,
  },
  {
    name: "PickupPINInput",
    group: "Domain components/Safety & verification",
    component: Rides.PickupPINInput as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: "sample", onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "PickupPointCard",
    group: "Domain components/Discovery & routes",
    component: Rides.PickupPointCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      label: "Book ride",
      address: "Chennai, India",
      onPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "PrivateRideGroupCard",
    group: "Domain components/Ride management",
    component: Rides.PrivateRideGroupCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      members: 1,
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ProfileCompletionCard",
    group: "Domain components/People & vehicles",
    component: Rides.ProfileCompletionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { percent: 85 } as Record<string, unknown>,
  },
  {
    name: "ProfileScreen",
    group: "Templates",
    component: Rides.ProfileScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      profile: {
        name: "Ananya Rao",
        rating: 4.8,
        verified: true,
        detail: "ORRB member",
        onView: () => undefined,
      },
      onEdit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "QuickMessageSelector",
    group: "Domain components/Communication",
    component: Rides.QuickMessageSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      messages: ["Example messages"],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RecommendedRideCard",
    group: "Domain components/Discovery & routes",
    component: Rides.RecommendedRideCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      onView: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RecurringRideCalendar",
    group: "Domain components/Scheduling",
    component: Rides.RecurringRideCalendar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: [50], onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "RecurringRideCard",
    group: "Domain components/Scheduling",
    component: Rides.RecurringRideCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      title: "Your upcoming commute",
      schedule: "Example schedule",
    } as Record<string, unknown>,
  },
  {
    name: "RecurringRideManagementScreen",
    group: "Templates",
    component:
      Rides.RecurringRideManagementScreen as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: {
      items: [
        {
          id: "example-1",
          title: "Your upcoming commute",
          schedule: "Example schedule",
        },
      ],
      onEdit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ReportUserSheet",
    group: "Domain components/Safety & verification",
    component: Rides.ReportUserSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      onReport: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideActivityTimeline",
    group: "Domain components/Ride management",
    component: Rides.RideActivityTimeline as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [{ id: "example-1", title: "Your upcoming commute" }],
    } as Record<string, unknown>,
  },
  {
    name: "RideAvailabilityIndicator",
    group: "Domain components/Ride management",
    component:
      Rides.RideAvailabilityIndicator as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { available: false } as Record<string, unknown>,
  },
  {
    name: "RideCancellationSheet",
    group: "Domain components/Ride management",
    component: Rides.RideCancellationSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      onConfirm: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideCompletionCard",
    group: "Domain components/Ride management",
    component: Rides.RideCompletionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "example-1",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 42,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya Rao" },
        status: "Confirmed",
      },
    } as Record<string, unknown>,
  },
  {
    name: "RideCostBreakdown",
    group: "Domain components/Fares & payments",
    component: Rides.RideCostBreakdown as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      lines: [
        { label: "Fuel", amount: 70 },
        { label: "Tolls", amount: 15 },
      ],
      total: 85,
    } as Record<string, unknown>,
  },
  {
    name: "RideCostEstimator",
    group: "Domain components/Fares & payments",
    component: Rides.RideCostEstimator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { amount: 85, seats: 3 } as Record<string, unknown>,
  },
  {
    name: "RideCostHistory",
    group: "Domain components/Fares & payments",
    component: Rides.RideCostHistory as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      items: [
        {
          id: "example-1",
          route: "Example route",
          date: "2027-01-04",
          amount: 85,
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "RideCreationScreen",
    group: "Templates",
    component: Rides.RideCreationScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      step: 1,
      onNext: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "RideCreationStepper",
    group: "Domain components/Ride management",
    component: Rides.RideCreationStepper as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { current: 1 } as Record<string, unknown>,
  },
  {
    name: "RideDetailsScreen",
    group: "Templates",
    component: Rides.RideDetailsScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        ...{
          id: "demo",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 40,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya", rating: 4.8, verified: true },
          vehicle: "Hyundai i20",
          status: "Confirmed",
          matchPercent: 94,
        },
        baseContribution: 75,
        feePerSeat: 10,
      },
      onBookSeats: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideDiscoveryScreen",
    group: "Templates",
    component: Rides.RideDiscoveryScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      mode: "driver",
      onModeChange: () => undefined,
      origin: "Adyar",
      destination: "Porur",
      onOriginChange: () => undefined,
      onDestinationChange: () => undefined,
      onSearch: () => undefined,
      rides: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 42,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya Rao" },
        },
      ],
      onRide: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideDriverVehicleSummary",
    group: "Domain components/People & vehicles",
    component: Rides.RideDriverVehicleSummary as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      driver: { name: "Arjun R.", rating: 4.8, verified: true },
      vehicle: "Hyundai i20",
      vehicleDetails: { color: "White", airConditioning: true },
      completed: 126,
    } as Record<string, unknown>,
  },
  {
    name: "RideEditSheet",
    group: "Domain components/Ride management",
    component: Rides.RideEditSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      ride: {
        id: "example-1",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 42,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya Rao" },
        status: "Confirmed",
      },
      onSave: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideFilterSheet",
    group: "Domain components/Discovery & routes",
    component: Rides.RideFilterSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: true,
      onClose: () => undefined,
      title: "Example sheet",
      options: [{ label: "Morning", value: "morning" }],
      value: ["morning"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideFrequencySelector",
    group: "Domain components/Scheduling",
    component: Rides.RideFrequencySelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: [50], onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "RideHistoryScreen",
    group: "Templates",
    component: Rides.RideHistoryScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      rides: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 42,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya Rao" },
        },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "RideManagementCard",
    group: "Domain components/Ride management",
    component: Rides.RideManagementCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      onView: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideMatchCard",
    group: "Domain components/Discovery & routes",
    component: Rides.RideMatchCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      onView: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideOfferCard",
    group: "Domain components/Ride management",
    component: Rides.RideOfferCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        ...{
          id: "demo",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 40,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya", rating: 4.8, verified: true },
          vehicle: "Hyundai i20",
          status: "Confirmed",
          matchPercent: 94,
        },
        origin: "Cyber Towers · Gate 2",
        destination: "Gachibowli · Main gate",
        departure: "6:30 PM",
        arrival: "7:05 PM",
        durationMinutes: 35,
        status: undefined,
        pricePerSeat: 120,
        seats: 2,
        bookedSeats: 1,
        pickup: {
          walkingMeters: 400,
          walkingMinutes: 4,
          instructions: "Meet near the security booth.",
        },
        driver: { name: "Arjun R.", rating: 4.8, verified: true },
        driverStats: { completed: 126, onTimePercent: 98, cancellations: 0 },
        vehicleDetails: {
          color: "White",
          airConditioning: true,
          maskedRegistration: "TS 09 •• 4821",
        },
        baseContribution: 110,
        feePerSeat: 10,
        organizationVerified: true,
        verificationSummary:
          "Demo: employer and driving licence checks recorded.",
        comfortNote: "Quiet commute preferred.",
      },
      variant: "compact",
      onBookSeats: () => undefined,
      bookingPolicy: "Demo cancellation policy: review before confirming.",
    } as Record<string, unknown>,
  },
  {
    name: "RidePolicyLinks",
    group: "Domain components/Ride management",
    component: Rides.RidePolicyLinks as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      policy: "Demo cancellation policy: review before confirming.",
      onPolicyPress: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RidePreferenceSelector",
    group: "Domain components/Ride management",
    component: Rides.RidePreferenceSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      options: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideReceipt",
    group: "Domain components/Fares & payments",
    component: Rides.RideReceipt as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      lines: [
        { label: "Fuel", amount: 70 },
        { label: "Tolls", amount: 15 },
      ],
      total: 85,
    } as Record<string, unknown>,
  },
  {
    name: "RideRequestCard",
    group: "Domain components/Ride management",
    component: Rides.RideRequestCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      origin: "Adyar",
      destination: "Porur",
      departure: "Tomorrow · 8:15 AM",
      seats: 3,
    } as Record<string, unknown>,
  },
  {
    name: "RideRequestScreen",
    group: "Templates",
    component: Rides.RideRequestScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "example-1",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 42,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya Rao" },
        status: "Confirmed",
      },
      seats: 3,
      onSeatsChange: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideSafetyStatus",
    group: "Domain components/Safety & verification",
    component: Rides.RideSafetyStatus as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride", verified: false } as Record<string, unknown>,
  },
  {
    name: "RideScheduleSelector",
    group: "Domain components/Scheduling",
    component: Rides.RideScheduleSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: new Date("2027-01-04T08:15:00"),
      onChange: () => undefined,
      label: "Book ride",
    } as Record<string, unknown>,
  },
  {
    name: "RideSearchBar",
    group: "Domain components/Discovery & routes",
    component: Rides.RideSearchBar as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      value: "sample",
      onChange: () => undefined,
      onSubmit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideSearchEmptyState",
    group: "Domain components/Discovery & routes",
    component: Rides.RideSearchEmptyState as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onChange: () => undefined } as Record<string, unknown>,
  },
  {
    name: "RideSearchResultsScreen",
    group: "Templates",
    component: Rides.RideSearchResultsScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      rides: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 42,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya Rao" },
        },
      ],
      onRide: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RideStatusTracker",
    group: "Domain components/Ride management",
    component: Rides.RideStatusTracker as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      steps: [{ id: "example-1", title: "Your upcoming commute" }],
    } as Record<string, unknown>,
  },
  {
    name: "RideSummaryCard",
    group: "Domain components/Ride management",
    component: Rides.RideSummaryCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
    } as Record<string, unknown>,
  },
  {
    name: "RideTimeFareHeader",
    group: "Domain components/Fares & payments",
    component: Rides.RideTimeFareHeader as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      departure: "6:30 PM",
      arrival: "7:05 PM",
      minutes: 35,
      km: 8.4,
      pricePerSeat: 120,
    } as Record<string, unknown>,
  },
  {
    name: "RouteComparisonCard",
    group: "Domain components/Discovery & routes",
    component: Rides.RouteComparisonCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      routes: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          km: 18,
          minutes: 42,
        },
      ],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RouteMatchIndicator",
    group: "Domain components/Discovery & routes",
    component: Rides.RouteMatchIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { percent: 85 } as Record<string, unknown>,
  },
  {
    name: "RouteSelectionCard",
    group: "Domain components/Discovery & routes",
    component: Rides.RouteSelectionCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      routes: [
        { id: "1", origin: "Adyar", destination: "Porur", km: 18, minutes: 40 },
      ],
      value: "1",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "RouteSelectionScreen",
    group: "Templates",
    component: Rides.RouteSelectionScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { onContinue: () => undefined, children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "SafetyCenterScreen",
    group: "Templates",
    component: Rides.SafetyCenterScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      onEmergency: () => undefined,
      onShare: () => undefined,
      children: exampleNode,
    } as Record<string, unknown>,
  },
  {
    name: "SafetyInformationCard",
    group: "Domain components/Safety & verification",
    component: Rides.SafetyInformationCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { message: "Your ride is ready" } as Record<string, unknown>,
  },
  {
    name: "SavedRouteCard",
    group: "Domain components/Discovery & routes",
    component: Rides.SavedRouteCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      origin: "Adyar",
      destination: "Porur",
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SeatAvailabilityIndicator",
    group: "Domain components/Ride management",
    component:
      Rides.SeatAvailabilityIndicator as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { seats: 2 } as Record<string, unknown>,
  },
  {
    name: "SeatLayout",
    group: "Domain components/Ride management",
    component: Rides.SeatLayout as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      seats: [{ id: "example-1", available: false }],
      selected: ["sample"],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "SettingsScreen",
    group: "Templates",
    component: Rides.SettingsScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      settings: [{ id: "example-1", label: "Book ride", value: false }],
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "ShareRideSheet",
    group: "Domain components/Ride management",
    component: Rides.ShareRideSheet as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      open: false,
      onClose: () => undefined,
      message: "Your ride is ready",
    } as Record<string, unknown>,
  },
  {
    name: "SplashScreen",
    group: "Templates",
    component: Rides.SplashScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute" } as Record<string, unknown>,
  },
  {
    name: "SystemMessage",
    group: "Domain components/Communication",
    component: Rides.SystemMessage as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { message: "Your ride is ready" } as Record<string, unknown>,
  },
  {
    name: "TemplateShell",
    group: "Templates",
    component: Rides.TemplateShell as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { title: "Your upcoming commute", children: exampleNode } as Record<
      string,
      unknown
    >,
  },
  {
    name: "TrustedContactCard",
    group: "Domain components/Safety & verification",
    component: Rides.TrustedContactCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { name: "Ananya Rao", detail: "Adyar · 8:15 AM" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "UnreadMessageIndicator",
    group: "Domain components/Communication",
    component: Rides.UnreadMessageIndicator as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { count: 3 } as Record<string, unknown>,
  },
  {
    name: "UpcomingRideCard",
    group: "Domain components/Ride management",
    component: Rides.UpcomingRideCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      ride: {
        id: "demo",
        origin: "Adyar",
        destination: "Porur",
        departure: "Tomorrow · 8:15 AM",
        distanceKm: 18,
        durationMinutes: 40,
        seats: 3,
        pricePerSeat: 85,
        driver: { name: "Ananya", rating: 4.8, verified: true },
        vehicle: "Hyundai i20",
        status: "Confirmed",
        matchPercent: 94,
      },
      onView: () => undefined,
      onRequest: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "UpcomingRidesScreen",
    group: "Templates",
    component: Rides.UpcomingRidesScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      rides: [
        {
          id: "example-1",
          origin: "Adyar",
          destination: "Porur",
          departure: "Tomorrow · 8:15 AM",
          distanceKm: 18,
          durationMinutes: 42,
          seats: 3,
          pricePerSeat: 85,
          driver: { name: "Ananya Rao" },
        },
      ],
      onView: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "UserAvailabilityIndicator",
    group: "Domain components/Ride management",
    component:
      Rides.UserAvailabilityIndicator as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { available: false } as Record<string, unknown>,
  },
  {
    name: "UserPreferenceBadge",
    group: "Domain components/Ride management",
    component: Rides.UserPreferenceBadge as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { label: "Book ride" } as Record<string, unknown>,
  },
  {
    name: "VehicleCard",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      registration: "Example registration",
      seats: 3,
      verified: false,
    } as Record<string, unknown>,
  },
  {
    name: "VehicleDocumentCard",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleDocumentCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      file: {
        name: "Ananya Rao",
        uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
      },
    } as Record<string, unknown>,
  },
  {
    name: "VehicleInformationCard",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleInformationCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      name: "Ananya Rao",
      registration: "Example registration",
      seats: 3,
      verified: false,
    } as Record<string, unknown>,
  },
  {
    name: "VehicleInsuranceCard",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleInsuranceCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "VehicleManagementScreen",
    group: "Templates",
    component: Rides.VehicleManagementScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      vehicles: [
        {
          id: "example-1",
          name: "Ananya Rao",
          registration: "Example registration",
          seats: 3,
        },
      ],
      onAdd: () => undefined,
      onEdit: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "VehiclePhotoGallery",
    group: "Domain components/People & vehicles",
    component: Rides.VehiclePhotoGallery as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      images: [{ id: "sample", source: sampleImage, label: "Sample photo" }],
      onSelect: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "VehicleSelector",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      vehicles: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "VehicleTypeSelector",
    group: "Domain components/People & vehicles",
    component: Rides.VehicleTypeSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      vehicles: [{ label: "Book ride", value: "sample" }],
      value: "sample",
      onChange: () => undefined,
    } as Record<string, unknown>,
  },
  {
    name: "VehicleVerificationStatus",
    group: "Domain components/Safety & verification",
    component:
      Rides.VehicleVerificationStatus as unknown as React.ComponentType<
        Record<string, unknown>
      >,
    props: { verified: false } as Record<string, unknown>,
  },
  {
    name: "VerificationScreen",
    group: "Templates",
    component: Rides.VerificationScreen as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { verified: false, onStart: () => undefined } as Record<
      string,
      unknown
    >,
  },
  {
    name: "VerificationStatusCard",
    group: "Domain components/Safety & verification",
    component: Rides.VerificationStatusCard as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { verified: false, detail: "Adyar · 8:15 AM" } as Record<
      string,
      unknown
    >,
  },
  {
    name: "VerifiedIdentityLedger",
    group: "Domain components/Safety & verification",
    component: Rides.VerifiedIdentityLedger as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {
      summary: "Demo: employer and driving licence checks recorded.",
      evidence: [
        { id: "license", label: "Driving licence", status: "verified" },
        { id: "induction", label: "Safety induction", status: "pending" },
      ],
    } as Record<string, unknown>,
  },
  {
    name: "VerifiedProfileBadge",
    group: "Domain components/Safety & verification",
    component: Rides.VerifiedProfileBadge as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: {} as Record<string, unknown>,
  },
  {
    name: "WeeklyRideSelector",
    group: "Domain components/Scheduling",
    component: Rides.WeeklyRideSelector as unknown as React.ComponentType<
      Record<string, unknown>
    >,
    props: { value: [50], onChange: () => undefined } as Record<
      string,
      unknown
    >,
  },
];
export function getFixture(name: string): Fixture {
  const found = fixtures.find((x) => x.name === name);
  if (!found) throw new Error("Missing fixture: " + name);
  return found;
}
