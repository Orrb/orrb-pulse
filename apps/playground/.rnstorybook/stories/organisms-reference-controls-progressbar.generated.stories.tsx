import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/Progressbar",
  id: "organisms-reference-controls-progressbar",
  component: getFixture("Progressbar").component,
  args: {
    ...{ label: "Progress", size: "medium" },
    ...getFixture("Progressbar").props,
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
    pulseDocId: "organisms-reference-controls-progressbar",
    docs: {
      description: {
        component:
          "Compatibility name for LinearProgress. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="info" />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="error" />',
    },
  },
};
export const Example6: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="info" size="small" />',
    },
  },
};
export const Example7: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="info" size="medium" />',
    },
  },
};
export const Example8: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="Progressbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Progressbar",
      fields: [
        { name: "value", expression: "50" },
        { name: "label", expression: '"Book ride"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["size"],
      defaults: { label: '"Progress"', size: '"medium"' },
      imports: 'import { Progressbar } from "@orrb/pulse";',
      setup: "",
      code: '<Progressbar value={50} label="Book ride" tone="info" size="large" />',
    },
  },
};
