import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/InlineAlert",
  id: "molecules-display-inlinealert",
  component: getFixture("InlineAlert").component,
  args: { ...{ tone: "info" }, ...getFixture("InlineAlert").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-inlinealert",
    docs: {
      description: { component: "Inline Alert using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: ["tone"],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  tone="info"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: ["tone"],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  tone="neutral"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: ["tone"],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  tone="success"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: ["tone"],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  tone="warning"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="InlineAlert" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineAlert",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "tone", expression: '"info"' },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: ["tone"],
      defaults: { tone: '"info"' },
      imports: 'import { InlineAlert } from "@orrb/pulse";',
      setup: "",
      code: '<InlineAlert\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  tone="error"\n  onDismiss={() => undefined}\n/>',
    },
  },
};
