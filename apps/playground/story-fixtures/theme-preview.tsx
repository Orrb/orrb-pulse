import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme, currency } from "@orrb/pulse";

/** Story-only consumer to demonstrate actual provider tokens without upgrading other widgets. */
export function ThemePreview() {
  const {
    palette: p,
    semantic: s,
    appearance,
    visualStyle,
    themeFamily,
    locale,
    reducedMotion,
    reducedTransparency,
    tokens,
    typography,
  } = useTheme();
  const hi = locale === "hi-IN";
  const copy = {
    title: hi ? "आपकी अगली यात्रा" : "Your next ride",
    caption: hi ? "आज · साझा यात्रा" : "Today · Shared commute",
    verified: hi ? "सत्यापित चालक" : "Verified driver",
    from: hi ? "साइबर टावर्स · गेट 2" : "Cyber Towers · Gate 2",
    to: hi ? "गाचीबौली · मुख्य गेट" : "Gachibowli · Main gate",
    fare: hi ? "प्रति सीट" : "Per seat",
    action: hi ? "यात्रा बुक करें" : "Book ride",
    live: hi ? "यात्रा जारी" : "Live trip",
    motion: hi ? "मोशन" : "Motion",
    material: hi ? "सतह" : "Surface",
    reduced: hi ? "कम" : "Reduced",
    standard: hi ? "सामान्य" : "Standard",
    opaque: hi ? "अपारदर्शी" : "Opaque",
    glass: hi ? "ग्लास" : "Glass",
  };
  const glass = visualStyle === "glass" && !reducedTransparency;
  const line = (text: string, secondary = false) => (
    <Text
      style={{
        color: secondary ? p.secondary : p.text,
        fontSize: typography.small,
        lineHeight: typography.smallLineHeight,
        flexShrink: 1,
      }}
    >
      {text}
    </Text>
  );
  const formatTime = (hour: number, minute: number) =>
    new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
      hour12: true,
    }).format(new Date(Date.UTC(2026, 0, 1, hour - 5, minute - 30)));
  return (
    <View
      style={[
        styles.page,
        { backgroundColor: p.background, padding: tokens.spacing.lg },
      ]}
      accessibilityLanguage={hi ? "hi-IN" : "en-IN"}
    >
      <View style={styles.header}>
        <Text
          accessibilityRole="header"
          style={{
            color: p.text,
            fontSize: typography.heading,
            lineHeight: typography.headingLineHeight,
            fontWeight: "700",
            flexShrink: 1,
          }}
        >
          {copy.title}
        </Text>
        <Text
          style={{
            color: p.secondary,
            fontSize: typography.small,
            lineHeight: typography.smallLineHeight,
          }}
        >
          {copy.caption}
        </Text>
      </View>
      <View
        style={[
          styles.card,
          {
            backgroundColor: glass ? p.glass : p.surface,
            borderColor: glass ? p.glassBorder : s.hairline,
            borderTopColor: glass ? p.glassBorder : s.topHighlight,
            borderRadius: tokens.radius.lg,
            padding: tokens.spacing.lg,
          },
        ]}
      >
        <View style={styles.row}>
          <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
            <Text style={[styles.time, { color: p.text }]}>
              {formatTime(18, 30)} – {formatTime(19, 5)}
            </Text>
            {line("35 " + (hi ? "मिनट" : "min"), true)}
          </View>
          <View style={{ alignItems: "flex-end", flexShrink: 0 }}>
            <Text style={[styles.time, { color: p.text }]}>
              {currency(120, locale)}
            </Text>
            {line(copy.fare, true)}
          </View>
        </View>
        <View
          style={{
            height: StyleSheet.hairlineWidth,
            backgroundColor: s.hairline,
          }}
        />
        <View style={styles.row}>
          <View
            style={{
              width: 14,
              alignItems: "center",
              alignSelf: "stretch",
              paddingVertical: 4,
            }}
          >
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: p.text,
              }}
            />
            <View
              style={{
                width: 1,
                flex: 1,
                minHeight: 16,
                backgroundColor: s.controlBorder,
              }}
            />
            <View
              style={{
                width: 10,
                height: 10,
                borderWidth: 2,
                borderColor: p.secondary,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={{ gap: 16, flex: 1, minWidth: 0 }}>
            {line(copy.from)}
            {line(copy.to)}
          </View>
        </View>
        <View
          style={{
            height: StyleSheet.hairlineWidth,
            backgroundColor: s.hairline,
          }}
        />
        <View style={[styles.row, { flexWrap: "wrap" }]}>
          <Text
            style={{
              color: s.verified,
              fontSize: 14,
              fontWeight: "600",
              flexShrink: 1,
            }}
          >
            {copy.verified}
          </Text>
          <Text
            style={{
              color: s.verified,
              fontSize: 14,
              fontWeight: "600",
              fontVariant: ["tabular-nums"],
            }}
          >
            98% {hi ? "समय पर" : "on time"}
          </Text>
        </View>
        <View
          style={{
            minHeight: tokens.touch.min,
            borderRadius: tokens.radius.md,
            backgroundColor: s.primaryAction,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 12,
            paddingVertical: 10,
          }}
        >
          <Text
            style={{
              color: s.onPrimaryAction,
              fontSize: typography.body,
              fontWeight: "700",
              textAlign: "center",
              fontVariant: ["tabular-nums"],
            }}
          >
            {copy.action} · {currency(120, locale)}
          </Text>
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <View style={[styles.row, { flexWrap: "wrap" }]}>
          <Text style={{ color: p.secondary, fontSize: 13, fontWeight: "600" }}>
            {themeFamily === "obsidian" ? "Obsidian" : hi ? "लेगेसी" : "Legacy"} ·{" "}
            {appearance === "dark"
              ? hi
                ? "डार्क"
                : "Dark"
              : hi
                ? "लाइट"
                : "Light"}
          </Text>
          <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: s.live,
                width: 8,
                height: 8,
                borderRadius: 4,
              }}
            />
            <Text
              style={{ color: s.liveText, fontSize: 14, fontWeight: "600" }}
            >
              {copy.live}
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {[
            p.background,
            p.surface,
            p.elevated,
            s.primaryAction,
            s.verified,
            s.focus,
          ].map((color, i) => (
            <View
              key={i}
              style={{
                flexGrow: 1,
                flexBasis: "30%",
                minWidth: 0,
                gap: 6,
                padding: 8,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: s.hairline,
                backgroundColor: p.elevated,
              }}
            >
              <View
                style={{
                  height: 24,
                  backgroundColor: color,
                  borderRadius: 5,
                  borderWidth: 1,
                  borderColor: s.controlBorder,
                }}
              />
              <Text
                style={{
                  color: p.secondary,
                  fontSize: 11,
                  fontVariant: ["tabular-nums"],
                }}
              >
                {color}
              </Text>
            </View>
          ))}
        </View>
        <View style={[styles.row, { flexWrap: "wrap" }]}>
          {line(
            copy.motion + ": " + (reducedMotion ? copy.reduced : copy.standard),
            true,
          )}
          {line(
            copy.material + ": " + (glass ? copy.glass : copy.opaque),
            true,
          )}
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    gap: 16,
    minWidth: 0,
  },
  header: { gap: 4, minWidth: 0 },
  card: { borderWidth: 1, gap: 16, minWidth: 0 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minWidth: 0,
  },
  time: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
});
