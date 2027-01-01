import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/Toast",
  id: "molecules-display-toast",
  component: getFixture("Toast").component,
  args: { ...{ duration: 3500, tone: "info" }, ...getFixture("Toast").props },
  argTypes: {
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
        defaultValue: { summary: '"info"' },
      },
    },
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onDismiss: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    duration: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "3500" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-toast",
    docs: {
      description: {
        component: "Displays brief status feedback after an action.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="Toast" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Toast",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onDismiss", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { duration: "3500", tone: '"info"' },
      imports: 'import { Toast } from "@orrb/pulse";',
      setup: "",
      code: '<Toast message="Your ride is ready" onDismiss={() => undefined} tone="error" />',
    },
  },
};
