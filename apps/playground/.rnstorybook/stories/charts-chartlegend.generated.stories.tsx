import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ChartLegend",
  id: "charts-chartlegend",
  component: getFixture("ChartLegend").component,
  args: { ...{}, ...getFixture("ChartLegend").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; color: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ label: string; color: string; }[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-chartlegend",
    docs: {
      description: { component: "Chart Legend using the supplied items." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChartLegend" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChartLegend",
      fields: [
        {
          name: "items",
          expression: '[{"label":"Book ride","color":"#38A169"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ChartLegend } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ChartLegend items={[{"label":"Book ride","color":"#38A169"}]} />',
    },
  },
};
