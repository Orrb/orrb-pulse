import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/StatusCard",
  id: "molecules-display-statuscard",
  component: getFixture("StatusCard").component,
  args: { ...{}, ...getFixture("StatusCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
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
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-statuscard",
    docs: {
      description: {
        component: "Status Card using the supplied title, status, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="info"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="info"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="neutral"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="success"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="warning"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="StatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports:
        'import { StatusCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<StatusCard\n  title="Your upcoming commute"\n  status="Confirmed"\n  tone="error"\n>\n  <Text>Your morning commute</Text>\n</StatusCard>',
    },
  },
};
