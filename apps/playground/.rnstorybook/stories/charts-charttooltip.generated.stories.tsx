import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ChartTooltip",
  id: "charts-charttooltip",
  component: getFixture("ChartTooltip").component,
  args: { ...{}, ...getFixture("ChartTooltip").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-charttooltip",
    docs: {
      description: {
        component: "Chart Tooltip using the supplied label, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChartTooltip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChartTooltip",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "value", expression: '"sample"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ChartTooltip } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ChartTooltip label="Book ride" value="sample" />',
    },
  },
};
