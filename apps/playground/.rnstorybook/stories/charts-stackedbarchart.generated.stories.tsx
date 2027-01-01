import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/StackedBarChart",
  id: "charts-stackedbarchart",
  component: getFixture("StackedBarChart").component,
  args: { ...{}, ...getFixture("StackedBarChart").props },
  argTypes: {
    data: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; values: number[]; }[]",
        required: true,
      },
      table: { type: { summary: "{ label: string; values: number[]; }[]" } },
    },
    series: {
      control: false,
      description: "",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-stackedbarchart",
    docs: {
      description: { component: "Stacked Bar Chart using the supplied data." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StackedBarChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StackedBarChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","values":[1]}]' },
        { name: "series", expression: '["Example series"]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { StackedBarChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<StackedBarChart data={[{"label":"Book ride","values":[1]}]} series={["Example series"]} />',
    },
  },
};
