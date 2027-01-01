import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/AsyncState",
  id: "organisms-future-patterns-asyncstate",
  component: getFixture("AsyncState").component,
  args: { ...{}, ...getFixture("AsyncState").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    status: {
      control: "select",
      options: ["error", "loading", "empty", "ready"],
      description: "",
      type: {
        name: "enum",
        value: ["error", "loading", "empty", "ready"],
        required: true,
      },
      table: { type: { summary: '"error" | "loading" | "empty" | "ready"' } },
    },
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    progress: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    onRetry: {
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
    pulseDocId: "organisms-future-patterns-asyncstate",
    docs: {
      description: {
        component:
          "Displays the ready, loading, empty or error state of a host-managed operation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AsyncState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AsyncState",
      fields: [
        { name: "status", expression: '"ready"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { AsyncState } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AsyncState status="ready"><Text>Your morning commute</Text></AsyncState>',
    },
  },
};
export const Example1: Story = {
  name: "Loading",
  args: { status: "loading", progress: 45 },
  render: (args) => <InteractiveExample name="AsyncState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AsyncState",
      fields: [
        { name: "status", expression: '"ready"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["status", "progress"],
      defaults: {},
      imports:
        'import { AsyncState } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AsyncState status="loading" progress={45}><Text>Your morning commute</Text></AsyncState>',
    },
  },
};
export const Example2: Story = {
  name: "Empty",
  args: { status: "empty" },
  render: (args) => <InteractiveExample name="AsyncState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AsyncState",
      fields: [
        { name: "status", expression: '"ready"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["status"],
      defaults: {},
      imports:
        'import { AsyncState } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AsyncState status="empty"><Text>Your morning commute</Text></AsyncState>',
    },
  },
};
export const Example3: Story = {
  name: "Failed",
  args: { status: "error", message: "Unable to load records" },
  render: (args) => <InteractiveExample name="AsyncState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AsyncState",
      fields: [
        { name: "status", expression: '"ready"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["status", "message"],
      defaults: {},
      imports:
        'import { AsyncState } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AsyncState\n  status="error"\n  message="Unable to load records"\n>\n  <Text>Your morning commute</Text>\n</AsyncState>',
    },
  },
};
