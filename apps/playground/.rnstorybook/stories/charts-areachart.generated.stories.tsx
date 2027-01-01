import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/AreaChart",
  id: "charts-areachart",
  component: getFixture("AreaChart").component,
  args: { ...{}, ...getFixture("AreaChart").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
      table: { type: { summary: "boolean | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-areachart",
    docs: {
      description: { component: "Area Chart using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AreaChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AreaChart",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AreaChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<AreaChart data={[{"label":"Book ride","value":50}]} label="Book ride" />',
    },
  },
};
