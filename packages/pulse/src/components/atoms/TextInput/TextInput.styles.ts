import { StyleSheet } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
export const textInputStyles = StyleSheet.create({
  row: {
    paddingHorizontal: primitive.spacing.md,
    minHeight: primitive.touch.large,
  },
  small: { minHeight: primitive.touch.min },
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: primitive.typography.body,
    minHeight: 44,
    paddingVertical: 10,
  },
});
