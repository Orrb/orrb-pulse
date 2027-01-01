import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/TrendIndicator",
  id: "charts-trendindicator",
  component: getFixture("TrendIndicator").component,
  args: { ...{}, ...getFixture("TrendIndicator").props },
  argTypes: {
    percent: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-trendindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TrendIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TrendIndicator",
      fields: [{ name: "percent", expression: "85" }],
      explicit: [],
      defaults: {},
      imports: 'import { TrendIndicator } from "@orrb/pulse-charts";',
      setup: "",
      code: "<TrendIndicator percent={85} />",
    },
  },
};
