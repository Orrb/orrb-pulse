import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/GaugeChart",
  id: "charts-gaugechart",
  component: getFixture("GaugeChart").component,
  args: {
    ...{ min: 0, max: 100, label: "Route reliability", unit: "%" },
    ...getFixture("GaugeChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Route reliability"' },
      },
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Current value supplied to the component.",
      type: { name: "other", value: "number", required: true },
      table: { type: { summary: "number" } },
    },
    min: {
      control: "number",
      description: "Smallest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "100" },
      },
    },
    unit: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"%"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-gaugechart",
    docs: {
      description: {
        component: "Gauge Chart using the supplied value, label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="GaugeChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GaugeChart",
      fields: [
        { name: "value", expression: "98" },
        { name: "label", expression: '"On-time percentage"' },
      ],
      explicit: [],
      defaults: {
        min: "0",
        max: "100",
        label: '"Route reliability"',
        unit: '"%"',
      },
      imports: 'import { GaugeChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<GaugeChart value={98} label="On-time percentage" />',
    },
  },
};
