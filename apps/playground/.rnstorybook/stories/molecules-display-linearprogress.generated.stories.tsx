import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/LinearProgress",
  id: "molecules-display-linearprogress",
  component: getFixture("LinearProgress").component,
  args: {
    ...{ label: "Progress", size: "medium" },
    ...getFixture("LinearProgress").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Progress"' },
      },
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Completion from 0 to 100.",
      type: { name: "other", value: "number", required: true },
      table: { type: { summary: "number" } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Component size preset.",
      type: {
        name: "enum",
        value: ["small", "medium", "large"],
        required: false,
      },
      table: {
        type: { summary: '"small" | "medium" | "large" | undefined' },
        defaultValue: { summary: '"medium"' },
      },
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
      table: { type: { summary: "Tone | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-linearprogress",
    docs: {
      description: {
        component: "Visualises completion progress along a horizontal track.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: [],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} tone="error" />',
    },
  },
};
export const Example6: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} size="small" />',
    },
  },
};
export const Example7: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} size="medium" />',
    },
  },
};
export const Example8: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={64} size="large" />',
    },
  },
};
export const Example9: Story = {
  name: "Complete",
  args: { value: 100, tone: "success" },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["value", "tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={100} tone="success" />',
    },
  },
};
export const Example10: Story = {
  name: "Empty",
  args: { value: 0 },
  render: (args) => <InteractiveExample name="LinearProgress" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinearProgress",
      fields: [
        { name: "label", expression: '"Profile completion"' },
        { name: "value", expression: "64" },
      ],
      explicit: ["value"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { LinearProgress } from "@orrb/pulse";',
      setup: "",
      code: '<LinearProgress label="Profile completion" value={0} />',
    },
  },
};
