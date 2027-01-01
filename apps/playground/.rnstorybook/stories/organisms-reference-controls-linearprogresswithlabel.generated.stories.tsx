import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/LinearProgressWithLabel",
  id: "organisms-reference-controls-linearprogresswithlabel",
  component: getFixture("LinearProgressWithLabel").component,
  args: {
    ...{ label: "Progress", showValue: true },
    ...getFixture("LinearProgressWithLabel").props,
  },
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
    showValue: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-linearprogresswithlabel",
    docs: {
      description: {
        component:
          "Linear Progress With Label using the supplied value, label.",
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
    <InteractiveExample name="LinearProgressWithLabel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "LinearProgressWithLabel",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Progress"', showValue: "true" },
      imports: 'import { LinearProgressWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgressWithLabel value={50} label="Book ride" />',
    },
  },
};
export const Example1: Story = {
  name: "Show value off",
  args: { showValue: false },
  render: (args) => (
    <InteractiveExample name="LinearProgressWithLabel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "LinearProgressWithLabel",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: ["showValue"],
      defaults: { label: '"Progress"', showValue: "true" },
      imports: 'import { LinearProgressWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgressWithLabel value={50} label="Book ride" showValue={false} />',
    },
  },
};
