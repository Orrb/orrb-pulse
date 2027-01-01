import { StyleSheet } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
export const checkboxStyles = StyleSheet.create({
  control: {
    minHeight: primitive.touch.min,
    minWidth: primitive.touch.min,
    justifyContent: "center",
  },
  disabled: { opacity: 0.5 },
  indicator: {
    borderRadius: 6,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
});
