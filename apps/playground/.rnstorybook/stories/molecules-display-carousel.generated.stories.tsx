import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/Carousel",
  id: "molecules-display-carousel",
  component: getFixture("Carousel").component,
  args: { ...{}, ...getFixture("Carousel").props },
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
    pulseDocId: "molecules-display-carousel",
    docs: {
      description: {
        component: "Displays a horizontally browsable collection of content.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Carousel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Carousel",
      fields: [
        { name: "pageWidth", expression: "1" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { Carousel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Carousel pageWidth={1}><Text>Your morning commute</Text></Carousel>",
    },
  },
};
