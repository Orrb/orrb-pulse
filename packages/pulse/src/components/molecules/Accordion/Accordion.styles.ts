import { StyleSheet } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import type { AccordionProps } from "./Accordion.types";

export const accordionStyles = StyleSheet.create({
  header: { minHeight: primitive.touch.min, justifyContent: "center" },
  headerText: { flex: 1, minWidth: 0 },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.8 },
});
export const accordionDensity: Record<
  NonNullable<AccordionProps["size"]>,
  number
> = {
  small: primitive.spacing.sm,
  medium: primitive.spacing.md,
  large: primitive.spacing.lg,
};
