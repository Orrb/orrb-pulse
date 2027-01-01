import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View, Text, StyleSheet } from "react-native";
import {
  primitive,
  obsidianTypography,
  obsidianMotion,
  resolvePalette,
  resolveSemanticColors,
  contrast,
  currency,
  numberFormat,
  distance,
  duration,
  useTheme,
} from "@orrb/pulse";

type Page =
  | "Colors"
  | "Typography"
  | "Spacing"
  | "Border radii"
  | "Shadows"
  | "Stroke widths"
  | "Utilities";
const meta = {
  title: "Theme",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function TokenPage({ page }: { page: Page }) {
  const { appearance, locale } = useTheme();
  const p = resolvePalette(appearance, undefined, "obsidian");
  const s = resolveSemanticColors(appearance, p, "obsidian");
  const hi = locale === "hi-IN";
  const translated: Record<Page, string> = {
    Colors: "रंग",
    Typography: "टाइपोग्राफी",
    Spacing: "अंतराल",
    "Border radii": "कोने",
    Shadows: "सतह और छाया",
    "Stroke widths": "रेखा की चौड़ाई",
    Utilities: "उपयोगिताएँ",
  };
  const label = (value: string) => (
    <Text
      style={{ color: p.text, fontWeight: "600", fontSize: 14, flexShrink: 1 }}
    >
      {value}
    </Text>
  );
  const hint = (value: string) => (
    <Text
      style={{
        color: p.secondary,
        fontSize: 12,
        lineHeight: 18,
        flexShrink: 1,
      }}
    >
      {value}
    </Text>
  );
  const panel = {
    backgroundColor: p.surface,
    borderColor: s.hairline,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 10,
    minWidth: 0,
  } as const;
  const row = (key: string, sample: React.ReactNode, value: string) => (
    <View
      key={key}
      style={[
        panel,
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        },
      ]}
    >
      <View style={{ minWidth: 80, flex: 1, gap: 4 }}>
        {label(key)}
        {hint(value)}
      </View>
      {sample}
    </View>
  );
  return (
    <View
      style={{
        backgroundColor: p.background,
        padding: 16,
        width: "100%",
        maxWidth: 900,
        alignSelf: "center",
        gap: 12,
        minWidth: 0,
      }}
    >
      <Text
        accessibilityRole="header"
        style={{
          fontSize: 26,
          lineHeight: 32,
          color: p.text,
          fontWeight: "700",
        }}
      >
        {hi ? translated[page] : page}
      </Text>
      {page === "Colors" && (
        <>
          {hint(
            hi
              ? "ऑब्सिडियन के रंग और अर्थपूर्ण भूमिकाएँ"
              : "Obsidian palette and semantic roles. Switch appearance to inspect the alternate palette.",
          )}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {Object.entries({ ...p, ...s }).map(([name, value]) => (
              <View
                key={name}
                style={[panel, { flexBasis: "29%", flexGrow: 1 }]}
              >
                <View
                  accessibilityLabel={name + ": " + value}
                  style={{
                    height: 40,
                    borderRadius: 6,
                    backgroundColor: value,
                    borderWidth: 1,
                    borderColor: s.controlBorder,
                  }}
                />
                {label(name)}
                {hint(value)}
              </View>
            ))}
          </View>
          {hint(
            "Primary action contrast · " +
              contrast(s.primaryAction, s.onPrimaryAction).toFixed(2) +
              ":1",
          )}
        </>
      )}
      {page === "Typography" && (
        <>
          {Object.entries(primitive.typography).map(([name, size]) => (
            <View key={name} style={panel}>
              {hint(
                name +
                  " · " +
                  size +
                  " / " +
                  obsidianTypography.lineHeights[
                    name as keyof typeof obsidianTypography.lineHeights
                  ] +
                  " pt",
              )}
              <Text
                style={{
                  color: p.text,
                  fontSize: size,
                  lineHeight:
                    obsidianTypography.lineHeights[
                      name as keyof typeof obsidianTypography.lineHeights
                    ],
                  fontWeight:
                    name === "heading" || name === "display" ? "700" : "400",
                }}
              >
                {hi ? "आपकी अगली यात्रा" : "Your next ride"}
              </Text>
            </View>
          ))}
          {row(
            "Tabular numerals",
            <Text
              style={{
                color: p.text,
                fontSize: 18,
                fontVariant: [...obsidianTypography.numeric.fontVariant],
              }}
            >
              {currency(120, locale)}
            </Text>,
            "tabular-nums",
          )}
        </>
      )}
      {page === "Spacing" &&
        Object.entries(primitive.spacing).map(([name, size]) =>
          row(
            name,
            <View
              style={{
                width: size,
                height: 20,
                backgroundColor: s.controlBorder,
                borderRadius: 2,
              }}
            />,
            size + "pt",
          ),
        )}
      {page === "Border radii" &&
        Object.entries(primitive.radius).map(([name, size]) =>
          row(
            name,
            <View
              style={{
                width: 64,
                height: 40,
                backgroundColor: p.muted,
                borderColor: s.controlBorder,
                borderWidth: 1,
                borderRadius: size,
              }}
            />,
            size + "pt",
          ),
        )}
      {page === "Shadows" && (
        <>
          {hint(
            hi
              ? "ऑब्सिडियन में सतह और हल्की सीमाएँ"
              : "Use layered surfaces and subtle hairlines for Obsidian. Legacy elevation tokens remain available for existing native screens.",
          )}
          {row(
            "Obsidian",
            <View
              style={{
                width: 64,
                height: 40,
                backgroundColor: p.elevated,
                borderColor: s.hairline,
                borderWidth: 1,
                borderRadius: 8,
              }}
            />,
            "Surface separation · no drop shadow",
          )}
          {Object.entries(primitive.elevation).map(([name, size]) =>
            row(
              "Legacy " + name,
              <View
                style={{
                  width: 64,
                  height: 40,
                  backgroundColor: p.elevated,
                  borderRadius: 8,
                  elevation: size,
                  shadowColor: "#000000",
                  shadowOpacity: 0.13,
                  shadowRadius: size,
                  shadowOffset: { width: 0, height: 2 },
                }}
              />,
              size + " elevation",
            ),
          )}
        </>
      )}
      {page === "Stroke widths" && (
        <>
          {hint(
            hi
              ? "नियंत्रण और आइकन की रेखाएँ"
              : "Hairline is platform-scaled. The 1.75pt icon stroke is a target for reviewed icon consumers.",
          )}
          {[
            ["Native hairline", StyleSheet.hairlineWidth],
            ["Control outline", 1],
            ["Optical icon stroke", 1.75],
            ["Focus outline", 2],
          ].map(([name, width]) =>
            row(
              String(name),
              <View
                style={{
                  width: 72,
                  height: Number(width),
                  backgroundColor: s.controlBorder,
                }}
              />,
              width + "pt",
            ),
          )}
        </>
      )}
      {page === "Utilities" && (
        <>
          {hint(
            hi
              ? "साझा स्वरूपण और डिज़ाइन उपयोगिताएँ"
              : "React Native-safe shared utilities; no desktop CSS-class dependency.",
          )}
          {row("currency(120, locale)", label(currency(120, locale)), "INR")}
          {row(
            "numberFormat(1260, locale)",
            label(numberFormat(1260, locale)),
            locale,
          )}
          {row("distance(0.4, locale)", label(distance(0.4, locale)), "km → m")}
          {row("duration(35)", label(duration(35)), "minutes")}
          {Object.entries(obsidianMotion)
            .filter(([, value]) => typeof value === "number")
            .map(([name, value]) =>
              row(
                "motion." + name,
                label(String(value)),
                name === "themeInitialOpacity" ? "opacity" : "ms",
              ),
            )}
        </>
      )}
    </View>
  );
}
export const Colors: Story = { render: () => <TokenPage page="Colors" /> };
export const Typography: Story = {
  render: () => <TokenPage page="Typography" />,
};
export const Spacing: Story = { render: () => <TokenPage page="Spacing" /> };
export const BorderRadii: Story = {
  render: () => <TokenPage page="Border radii" />,
};
export const Shadows: Story = { render: () => <TokenPage page="Shadows" /> };
export const StrokeWidths: Story = {
  render: () => <TokenPage page="Stroke widths" />,
};
export const Utilities: Story = {
  render: () => <TokenPage page="Utilities" />,
};
