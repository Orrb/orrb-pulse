import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/ActivityIndicator",
  id: "molecules-display-activityindicator",
  component: getFixture("ActivityIndicator").component,
  args: {
    ...{ label: "Loading", size: "small", showLabel: true },
    ...getFixture("ActivityIndicator").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Announced while loading; hide it visually with showLabel.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Loading"' },
      },
    },
    size: {
      control: "select",
      options: ["small", "large"],
      description: "Component size preset.",
      type: { name: "enum", value: ["small", "large"], required: false },
      table: {
        type: { summary: '"small" | "large" | undefined' },
        defaultValue: { summary: '"small"' },
      },
    },
    showLabel: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    color: {
      control: "color",
      description: "Spinner color; defaults to the primary color.",
      type: { name: "other", value: "string | undefined", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-activityindicator",
    docs: {
      description: {
        component:
          "Compatibility name for Loader. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ActivityIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActivityIndicator",
      fields: [{ name: "label", expression: '"Book ride"' }],
      explicit: [],
      defaults: { label: '"Loading"', size: '"small"', showLabel: "true" },
      imports: 'import { ActivityIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<ActivityIndicator label="Book ride" />',
    },
  },
};
export const Example1: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="ActivityIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActivityIndicator",
      fields: [{ name: "label", expression: '"Book ride"' }],
      explicit: ["size"],
      defaults: { label: '"Loading"', size: '"small"', showLabel: "true" },
      imports: 'import { ActivityIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<ActivityIndicator label="Book ride" size="small" />',
    },
  },
};
export const Example2: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="ActivityIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActivityIndicator",
      fields: [{ name: "label", expression: '"Book ride"' }],
      explicit: ["size"],
      defaults: { label: '"Loading"', size: '"small"', showLabel: "true" },
      imports: 'import { ActivityIndicator } from "@orrb/pulse";',
      setup: "",
      code: '<ActivityIndicator label="Book ride" size="large" />',
    },
  },
};
