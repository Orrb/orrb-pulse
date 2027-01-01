import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/SwipeableCarousel",
  id: "molecules-display-swipeablecarousel",
  component: getFixture("SwipeableCarousel").component,
  args: { ...{}, ...getFixture("SwipeableCarousel").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    pageWidth: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onPageChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((i: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((i: number) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-swipeablecarousel",
    docs: {
      description: {
        component:
          "Compatibility name for Carousel. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SwipeableCarousel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwipeableCarousel",
      fields: [
        { name: "pageWidth", expression: "1" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SwipeableCarousel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<SwipeableCarousel pageWidth={1}><Text>Your morning commute</Text></SwipeableCarousel>",
    },
  },
};
