import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/Sparkline",
  id: "charts-sparkline",
  component: getFixture("Sparkline").component,
  args: {
    ...{ label: "Line chart", area: false },
    ...getFixture("Sparkline").props,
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
    pulseDocId: "charts-sparkline",
    docs: {
      description: {
        component:
          "Compatibility name for LineChart. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Sparkline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Sparkline",
      fields: [
        { name: "data", expression: '[{"label":"Book ride","value":50}]' },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Line chart"', area: "false" },
      imports: 'import { Sparkline } from "@orrb/pulse-charts";',
      setup: "",
      code: '<Sparkline data={[{"label":"Book ride","value":50}]} label="Book ride" />',
    },
  },
};
