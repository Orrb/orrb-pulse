import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/HorizontalBarChart",
  id: "charts-horizontalbarchart",
  component: getFixture("HorizontalBarChart").component,
  args: { ...{}, ...getFixture("HorizontalBarChart").props },
  argTypes: {
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-horizontalbarchart",
    docs: {
      description: {
        component: "Horizontal Bar Chart using the supplied data.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="HorizontalBarChart" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HorizontalBarChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { HorizontalBarChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<HorizontalBarChart data={[{"label":"Book ride","value":50}]} />',
    },
  },
};
