import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/BarChart",
  id: "charts-barchart",
  component: getFixture("BarChart").component,
  args: { ...{ label: "Bar chart" }, ...getFixture("BarChart").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Bar chart"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-barchart",
    docs: {
      description: { component: "Bar Chart using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="BarChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BarChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Bar chart"' },
      imports: 'import { BarChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<BarChart data={[{"label":"Book ride","value":50}]} label="Book ride" />',
    },
  },
};
