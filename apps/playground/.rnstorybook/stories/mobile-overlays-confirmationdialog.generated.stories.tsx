import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/ConfirmationDialog",
  id: "mobile-overlays-confirmationdialog",
  component: getFixture("ConfirmationDialog").component,
  args: {
    ...{ confirmLabel: "Confirm", cancelLabel: "Cancel", destructive: false },
    ...getFixture("ConfirmationDialog").props,
  },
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
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onConfirm: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    dismissible: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    fullScreen: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    confirmLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Confirm"' },
      },
    },
    cancelLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Cancel"' },
      },
    },
    destructive: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-confirmationdialog",
    docs: {
      description: {
        component: "Requests confirmation before completing an action.",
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
    <InteractiveExample name="ConfirmationDialog" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ConfirmationDialog",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {
        confirmLabel: '"Confirm"',
        cancelLabel: '"Cancel"',
        destructive: "false",
      },
      imports:
        'import { ConfirmationDialog } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ConfirmationDialog\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  onConfirm={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</ConfirmationDialog>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="ConfirmationDialog" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ConfirmationDialog",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {
        confirmLabel: '"Confirm"',
        cancelLabel: '"Cancel"',
        destructive: "false",
      },
      imports:
        'import { ConfirmationDialog } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ConfirmationDialog\n  open\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  onConfirm={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</ConfirmationDialog>',
    },
  },
};
export const Example2: Story = {
  name: "Destructive on",
  args: { destructive: true },
  render: (args) => (
    <InteractiveExample name="ConfirmationDialog" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ConfirmationDialog",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: ["destructive"],
      defaults: {
        confirmLabel: '"Confirm"',
        cancelLabel: '"Cancel"',
        destructive: "false",
      },
      imports:
        'import { ConfirmationDialog } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ConfirmationDialog\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  onConfirm={() => undefined}\n  destructive\n>\n  <Text>Your morning commute</Text>\n</ConfirmationDialog>',
    },
  },
};
