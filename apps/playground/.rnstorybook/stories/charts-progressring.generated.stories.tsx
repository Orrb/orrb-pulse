import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ProgressRing",
  id: "charts-progressring",
  component: getFixture("ProgressRing").component,
  args: { ...{ label: "Progress" }, ...getFixture("ProgressRing").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Progress"' },
      },
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Current value supplied to the component.",
      type: { name: "other", value: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-progressring",
    docs: {
      description: {
        component: "Progress Ring using the supplied value, label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ProgressRing" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ProgressRing",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Progress"' },
      imports: 'import { ProgressRing } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ProgressRing value={50} label="Book ride" />',
    },
  },
};
