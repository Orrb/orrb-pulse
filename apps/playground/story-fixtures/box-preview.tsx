import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "@orrb/pulse";

/** Story-only children; the production Box remains content-agnostic. */
export function BoxPreviewContent() {
  const { palette, locale } = useTheme();
  const hi = locale === "hi-IN";
  const items = [
    { label: hi ? "पिकअप" : "Pickup", value: hi ? "गेट 2" : "Gate 2" },
    { label: hi ? "गंतव्य" : "Drop-off", value: hi ? "मुख्य गेट" : "Main gate" },
    { label: hi ? "किराया" : "Fare", value: "₹120" },
  ];
  return (
    <>
      {items.map((item) => (
        <View
          key={item.label}
          style={{
            minWidth: 0,
            maxWidth: "100%",
            flexShrink: 1,
            padding: 10,
            gap: 4,
            borderWidth: 1,
            borderColor: palette.border,
            borderRadius: 10,
            backgroundColor: palette.surface,
          }}
        >
          <Text
            style={{ fontSize: 12, color: palette.secondary, flexShrink: 1 }}
          >
            {item.label}
          </Text>
          <Text
            style={{
              fontSize: 15,
              lineHeight: 21,
              fontWeight: "600",
              color: palette.text,
              flexShrink: 1,
              fontVariant: ["tabular-nums"],
            }}
          >
            {item.value}
          </Text>
        </View>
      ))}
    </>
  );
}
