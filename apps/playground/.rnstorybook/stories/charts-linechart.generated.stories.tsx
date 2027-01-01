import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/LineChart",
  id: "charts-linechart",
  component: getFixture("LineChart").component,
  args: {
    ...{ label: "Line chart", area: false },
    ...getFixture("LineChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Line chart"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
    area: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-linechart",
    docs: {
      description: { component: "Line Chart using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LineChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LineChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Line chart"', area: "false" },
      imports: 'import { LineChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<LineChart data={[{"label":"Book ride","value":50}]} label="Book ride" />',
    },
  },
};
