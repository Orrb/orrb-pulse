import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/CircularProgress",
  id: "charts-circularprogress",
  component: getFixture("CircularProgress").component,
  args: { ...{ label: "Progress" }, ...getFixture("CircularProgress").props },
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
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-circularprogress",
    docs: {
      description: {
        component:
          "Compatibility name for ProgressRing. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CircularProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CircularProgress",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Progress"' },
      imports: 'import { CircularProgress } from "@orrb/pulse-charts";',
      setup: "",
      code: '<CircularProgress value={50} label="Book ride" />',
    },
  },
};
