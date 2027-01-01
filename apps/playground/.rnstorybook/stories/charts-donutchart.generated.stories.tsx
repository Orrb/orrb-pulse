import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/DonutChart",
  id: "charts-donutchart",
  component: getFixture("DonutChart").component,
  args: { ...{}, ...getFixture("DonutChart").props },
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
    pulseDocId: "charts-donutchart",
    docs: {
      description: { component: "Donut Chart using the supplied data." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DonutChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DonutChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DonutChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<DonutChart data={[{"label":"Book ride","value":50}]} />',
    },
  },
};
