import { namedDevices, namedDeviceGroups } from "./device-catalog";

/** Storybook-only configuration. Never imported by runtime component packages. */
export const cinema = {
  background: "#ffffff",
  surface: "#f5f7f8",
  raised: "#ffffff",
  edge: "#dce2e6",
  text: "#202b32",
  muted: "#586670",
  accent: "#16685F",
  highlight: "#16685F",
  jade: "#16685F",
  focus: "#16685F",
} as const;

// Logical CSS viewports, not physical screen pixels or an exhaustive handset database.
const device = (
  name: string,
  width: number,
  height: number,
  type: "mobile" | "tablet" | "desktop",
) => ({
  name: `${name} · ${width} × ${height}`,
  styles: { width: `${width}px`, height: `${height}px` },
  type,
});
export const devices = {
  compactClassic: device("Compact classic", 320, 480, "mobile"),
  narrowFold: device("Narrow foldable", 280, 653, "mobile"),
  compact: device("Compact SE-class", 320, 568, "mobile"),
  compactTall: device("Compact tall", 320, 640, "mobile"),
  compactFold: device("Compact foldable", 344, 882, "mobile"),
  smallAndroid: device("Small Android", 360, 640, "mobile"),
  androidMedium: device("Android mid-height", 360, 720, "mobile"),
  androidTall: device("Android tall", 360, 780, "mobile"),
  androidStandard: device("Android standard", 360, 800, "mobile"),
  smallIos: device("Small iOS", 375, 667, "mobile"),
  notchedCompact: device("Compact notched", 375, 812, "mobile"),
  androidMid: device("Android mid-size", 384, 854, "mobile"),
  standard: device("Standard", 390, 844, "mobile"),
  standardTall: device("Standard tall", 393, 852, "mobile"),
  modernCompact: device("Modern compact", 402, 874, "mobile"),
  androidLarge: device("Large Android", 412, 892, "mobile"),
  androidLargeTall: device("Large Android tall", 412, 915, "mobile"),
  wideClassic: device("Wide classic", 414, 736, "mobile"),
  wideNotched: device("Wide notched", 414, 896, "mobile"),
  wideMax: device("Large wide", 428, 926, "mobile"),
  large: device("Large", 430, 932, "mobile"),
  extraLarge: device("Extra large", 440, 956, "mobile"),
  androidWide: device("Wide Android", 480, 960, "mobile"),
  landscapeSmall: device("Phone landscape", 667, 375, "mobile"),
  landscapeStandard: device("Standard landscape", 844, 390, "mobile"),
  foldOpen: device("Foldable open", 673, 841, "tablet"),
  foldSquare: device("Foldable square", 744, 840, "tablet"),
  tabletSmall: device("Small tablet", 600, 960, "tablet"),
  tablet: device("Tablet", 768, 1024, "tablet"),
  tabletModern: device("Modern tablet", 820, 1180, "tablet"),
  tabletLarge: device("Large tablet", 1024, 1366, "tablet"),
  tabletLandscape: device("Tablet landscape", 1024, 768, "tablet"),
  desktop: device("Desktop", 1280, 800, "desktop"),
  desktopLarge: device("Large desktop", 1440, 900, "desktop"),
  ...namedDevices,
} as const;
export const deviceGroups = [
  {
    label: "Compact phones",
    keys: [
      "compactClassic",
      "narrowFold",
      "compact",
      "compactTall",
      "compactFold",
      "smallAndroid",
      "androidMedium",
      "androidTall",
      "androidStandard",
      "smallIos",
      "notchedCompact",
    ],
  },
  {
    label: "Standard phones",
    keys: ["androidMid", "standard", "standardTall", "modernCompact"],
  },
  {
    label: "Large phones",
    keys: [
      "androidLarge",
      "androidLargeTall",
      "wideClassic",
      "wideNotched",
      "wideMax",
      "large",
      "extraLarge",
      "androidWide",
    ],
  },
  { label: "Landscape phones", keys: ["landscapeSmall", "landscapeStandard"] },
  {
    label: "Foldables and tablets",
    keys: [
      "foldOpen",
      "foldSquare",
      "tabletSmall",
      "tablet",
      "tabletModern",
      "tabletLarge",
      "tabletLandscape",
    ],
  },
  ...namedDeviceGroups,
  { label: "Desktop", keys: ["desktop", "desktopLarge"] },
] as const satisfies ReadonlyArray<{
  label: string;
  keys: readonly (keyof typeof devices)[];
}>;
export function simulatedSafeArea(key: string | undefined) {
  if (
    [
      "standard",
      "standardTall",
      "modernCompact",
      "large",
      "extraLarge",
      "notchedCompact",
      "wideNotched",
    ].includes(key ?? "")
  )
    return { top: 44, right: 0, bottom: 34, left: 0 };
  if (["landscapeStandard"].includes(key ?? ""))
    return { top: 0, right: 44, bottom: 21, left: 44 };
  if (
    key &&
    key in devices &&
    devices[key as keyof typeof devices].type === "mobile"
  )
    return { top: 20, right: 0, bottom: 0, left: 0 };
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

export const fluid = "100pct-100pct";
export type InteractionRecord = {
  kind: "callback" | "state" | "props" | "reset";
  component: string;
  name: string;
  detail: string;
  time: number;
};
export type LayoutIssue = {
  kind: "overflow" | "truncation" | "touch" | "name";
  element: string;
  detail: string;
};
export type BoxMeasure = {
  element: string;
  x: number;
  y: number;
  width: number;
  height: number;
  padding: string;
  margin: string;
  gap: string;
};
export type QAReport = {
  width: number;
  height: number;
  contentWidth: number;
  contentHeight: number;
  issues: LayoutIssue[];
  inspected: BoxMeasure | null;
  scanned: number;
  capped: boolean;
};
export const channelTag = "orrb-workbench-v1";
