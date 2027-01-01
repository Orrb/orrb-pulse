export type ColorMode = "light" | "dark" | "system";
export type Appearance = Exclude<ColorMode, "system">;
export type VisualStyle = "standard" | "glass";
/** Legacy tokens are available for explicit compatibility; the Pulse provider defaults to Obsidian. */
export type ThemeFamily = "legacy" | "obsidian";
export type Tone = "neutral" | "success" | "warning" | "error" | "info";
export const primitive = {
  spacing: { none: 0, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
  radius: { none: 0, sm: 8, md: 12, lg: 20, xl: 28, pill: 999 },
  typography: {
    caption: 12,
    small: 14,
    body: 16,
    title: 20,
    heading: 26,
    display: 36,
  },
  touch: { min: 48, large: 56 },
  motion: { fast: 120, normal: 200, slow: 280 },
  breakpoints: { compact: 360, medium: 600, expanded: 900 },
  icons: { small: 16, medium: 22, large: 28 },
  glass: { clear: 30, frost: 65, smoked: 80 },
  elevation: { low: 2, high: 8 },
} as const;
export const palettes = {
  light: {
    background: "#F3F4F6",
    surface: "#FFFFFF",
    elevated: "#FAFAFB",
    muted: "#E7E9ED",
    text: "#17191D",
    secondary: "#545C66",
    border: "#D6D9DF",
    primary: "#1C2026",
    onPrimary: "#FFFFFF",
    success: "#17643B",
    warning: "#89520A",
    error: "#AF263C",
    info: "#175CA1",
    glass: "rgba(255,255,255,0.68)",
    scrim: "rgba(0,0,0,0.52)",
    glassBorder: "rgba(255,255,255,0.92)",
  },
  dark: {
    background: "#101215",
    surface: "#1A1D22",
    elevated: "#24282E",
    muted: "#30353D",
    text: "#F5F6F7",
    secondary: "#AEB6C1",
    border: "#3D434D",
    primary: "#F4F5F6",
    onPrimary: "#16191E",
    success: "#85D4AC",
    warning: "#F0C87B",
    error: "#FFBD88",
    info: "#94C8FF",
    glass: "rgba(26,29,34,0.70)",
    scrim: "rgba(0,0,0,0.60)",
    glassBorder: "rgba(255,255,255,0.20)",
  },
} as const;
export type Palette = { -readonly [K in keyof typeof palettes.light]: string };
/** Obsidian mobile palette. Primary action and live signals are intentionally separate. */
export const obsidianPalettes = {
  light: {
    background: "#F3F3F5",
    surface: "#FFFFFF",
    elevated: "#FAFAFC",
    muted: "#E9E9ED",
    text: "#181A20",
    secondary: "#50535D",
    border: "#D3D4DA",
    primary: "#22252B",
    onPrimary: "#FFFFFF",
    success: "#116444",
    warning: "#85530A",
    error: "#934315",
    info: "#295A92",
    glass: "rgba(255,255,255,0.94)",
    scrim: "rgba(0,0,0,0.52)",
    glassBorder: "rgba(27,29,36,0.14)",
  },
  dark: {
    background: "#09090B",
    surface: "#111216",
    elevated: "#181A20",
    muted: "#24262D",
    text: "#F5F5F7",
    secondary: "#B4B6C0",
    border: "#34363E",
    primary: "#F1F2F4",
    onPrimary: "#181A20",
    success: "#5FD3A2",
    warning: "#F0C87B",
    error: "#FFBD88",
    info: "#A6C8F5",
    glass: "rgba(17,18,22,0.94)",
    scrim: "rgba(0,0,0,0.60)",
    glassBorder: "rgba(255,255,255,0.16)",
  },
} as const satisfies Record<Appearance, Palette>;

/** Roles that must not be substituted with the generic primary colour. */
export type SemanticColors = {
  primaryAction: string;
  onPrimaryAction: string;
  live: string;
  liveText: string;
  verified: string;
  destructive: string;
  focus: string;
  controlBorder: string;
  hairline: string;
  topHighlight: string;
  selected: string;
  onSelected: string;
};
export function resolveSemanticColors(
  appearance: Appearance,
  palette: Palette,
  family: ThemeFamily = "legacy",
): SemanticColors {
  const dark = appearance === "dark";
  return {
    primaryAction: palette.primary,
    onPrimaryAction: palette.onPrimary,
    live:
      family === "obsidian" ? (dark ? "#A8C0D9" : "#365873") : palette.error,
    liveText:
      family === "obsidian" ? (dark ? "#B7CDE3" : "#365873") : palette.error,
    verified: palette.success,
    destructive: palette.error,
    focus: dark ? "#C3C5CF" : "#51545F",
    controlBorder: "#777A86",
    hairline: dark ? "rgba(255,255,255,0.08)" : "rgba(24,26,32,0.10)",
    topHighlight: dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.85)",
    selected: palette.muted,
    onSelected: palette.text,
  };
}
/** Shared, non-layout-changing transition settings for reviewed components. */
export const obsidianMotion = {
  ...primitive.motion,
  theme: 180,
  themeInitialOpacity: 0.96,
  spring: { stiffness: 360, damping: 32, mass: 1 },
  stagger: 32,
} as const;
export const obsidianTypography = {
  ...primitive.typography,
  numeric: { fontVariant: ["tabular-nums"] as const },
  bodyLineHeight: 24,
  smallLineHeight: 20,
  headingLineHeight: 32,
  lineHeights: {
    caption: 16,
    small: 20,
    body: 24,
    title: 28,
    heading: 32,
    display: 44,
  },
} as const;
export function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex))
    throw new Error("Expected six-digit hex color");
  const rgb = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!;
}
export function contrast(a: string, b: string): number {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function onColor(
  background: string,
  light = "#FFFFFF",
  dark = "#000000",
): string {
  return contrast(background, light) >= contrast(background, dark)
    ? light
    : dark;
}
export function resolvePalette(
  mode: Appearance,
  accent?: string,
  family: ThemeFamily = "legacy",
): Palette {
  const palette: Palette = {
    ...(family === "obsidian" ? obsidianPalettes : palettes)[mode],
  };
  if (accent && /^#[0-9a-f]{6}$/i.test(accent)) {
    palette.primary = accent;
    palette.onPrimary = onColor(accent);
  }
  return palette;
}
export function toneColor(p: Palette, tone: Tone = "neutral") {
  return tone === "neutral" ? p.secondary : p[tone];
}
/** Blends two six-digit hex colors; amount is the share of tint (0–1). */
export function mixColor(base: string, tint: string, amount: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(channel(base, i) * (1 - amount) + channel(tint, i) * amount)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
/** Opaque, low-emphasis fill for a semantic tone. */
export function toneSurface(p: Palette, tone: Tone = "neutral") {
  return tone === "neutral" ? p.muted : mixColor(p.surface, p[tone], 0.1);
}
export const shadows = {
  light: "0px 1px 2px rgba(24,26,32,0.05), 0px 6px 16px rgba(24,26,32,0.07)",
  dark: "0px 1px 2px rgba(0,0,0,0.40), 0px 6px 16px rgba(0,0,0,0.32)",
} as const satisfies Record<Appearance, string>;
export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
export function currency(amount: number, locale = "en-IN", code = "INR") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
  }).format(amount);
}
export function numberFormat(value: number, locale = "en-IN") {
  return new Intl.NumberFormat(locale).format(value);
}
export function distance(km: number, locale = "en-IN") {
  return km < 1
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(
        km * 1000,
      ) + " m"
    : new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(km) +
        " km";
}
export function duration(minutes: number) {
  const n = Math.max(0, Math.round(minutes));
  return n < 60 ? n + " min" : Math.floor(n / 60) + " h " + (n % 60) + " min";
}
export function formatDate(date: Date, locale = "en-IN") {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
}
export function maskSensitive(value: string, visible = 0) {
  return (
    "•".repeat(Math.max(0, value.length - visible)) +
    (visible > 0 ? value.slice(-visible) : "")
  );
}
export function normalizePIN(value: string, length = 4) {
  return value.replace(/\D/g, "").slice(0, length);
}
export const componentTokens = {
  button: {
    height: primitive.touch.min,
    large: primitive.touch.large,
    radius: primitive.radius.md,
  },
  input: { height: primitive.touch.large, radius: primitive.radius.md },
  card: { padding: primitive.spacing.lg, radius: primitive.radius.lg },
} as const;
