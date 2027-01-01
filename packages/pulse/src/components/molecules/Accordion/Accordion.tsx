import React from "react";
import { Animated } from "react-native";
import {
  MotionPressable,
  MotionCollapse,
  useMotionNumber,
} from "../../../motion";
import { Icon } from "../../icons";
import {
  Stack,
  HStack,
  Label,
  Caption,
  Surface,
  Divider,
} from "../../foundations";
import { accordionStyles, accordionDensity } from "./Accordion.styles";
import type { AccordionProps } from "./Accordion.types";

export function Accordion({
  title,
  description,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  disabled = false,
  size = "medium",
}: AccordionProps) {
  const [internalOpen, setOpen] = React.useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const turn = useMotionNumber(open ? 1 : 0);
  const padding = accordionDensity[size];
  return (
    <Surface padding={padding}>
      <Stack gap={open ? padding : 0}>
        <MotionPressable
          accessibilityRole="button"
          accessibilityLabel={title}
          accessibilityHint={description}
          accessibilityState={{ expanded: open, disabled }}
          disabled={disabled}
          onPress={() => {
            if (disabled) return;
            const next = !open;
            if (controlledOpen === undefined) setOpen(next);
            onOpenChange?.(next);
          }}
          style={({ pressed }) => [
            accordionStyles.header,
            disabled
              ? accordionStyles.disabled
              : pressed
                ? accordionStyles.pressed
                : undefined,
          ]}
        >
          <HStack align="center" justify="space-between" gap={padding}>
            <Stack gap={4} style={accordionStyles.headerText}>
              <Label>{title}</Label>
              {description && <Caption>{description}</Caption>}
            </Stack>
            <Animated.View
              pointerEvents="none"
              style={{
                transform: [
                  {
                    rotate: turn.interpolate({
                      inputRange: [0, 1],
                      outputRange: ["0deg", "180deg"],
                    }),
                  },
                ],
              }}
            >
              <Icon name="chevron-down" size={20} muted />
            </Animated.View>
          </HStack>
        </MotionPressable>
        <MotionCollapse open={open}>
          <Stack gap={padding}>
            <Divider />
            {children}
          </Stack>
        </MotionCollapse>
      </Stack>
    </Surface>
  );
}
