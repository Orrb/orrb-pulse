import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Identity & status/StatusIndicator",
  id: "molecules-display-statusindicator",
  component: getFixture("StatusIndicator").component,
  args: { ...{ tone: "neutral" }, ...getFixture("StatusIndicator").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: {
        type: { summary: "Tone | undefined" },
        defaultValue: { summary: '"neutral"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-statusindicator",
    docs: {
      description: { component: "Status Indicator using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: [],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="success" />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="StatusIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusIndicator",
      fields: [
        { name: "label", expression: '"Driver arriving"' },
        { name: "tone", expression: '"success"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { StatusIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<StatusIndicator label="Driver arriving" tone="error" />',
    },
  },
};
