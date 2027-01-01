import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/Histogram",
  id: "charts-histogram",
  component: getFixture("Histogram").component,
  args: {
    ...{ bins: 6, label: "Ride durations" },
    ...getFixture("Histogram").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Ride durations"' },
      },
    },
    values: {
      control: false,
      description: "",
      type: { name: "other", value: "number[]", required: true },
      table: { type: { summary: "number[]" } },
    },
    bins: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "6" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-histogram",
    docs: { description: { component: "Histogram using the supplied label." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Histogram" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Histogram",
      fields: [
        { name: "values", expression: "[18,20,22,23,24,25,25,27,29,30,35,42]" },
        { name: "bins", expression: "5" },
      ],
      explicit: [],
      defaults: { bins: "6", label: '"Ride durations"' },
      imports: 'import { Histogram } from "@orrb/pulse-charts";',
      setup: "",
      code: "<Histogram values={[18,20,22,23,24,25,25,27,29,30,35,42]} bins={5} />",
    },
  },
};
