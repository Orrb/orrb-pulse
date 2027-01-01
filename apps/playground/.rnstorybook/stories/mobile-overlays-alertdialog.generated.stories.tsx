import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/AlertDialog",
  id: "mobile-overlays-alertdialog",
  component: getFixture("AlertDialog").component,
  args: { ...{ acknowledge: "OK" }, ...getFixture("AlertDialog").props },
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
    acknowledge: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"OK"' },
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
    pulseDocId: "mobile-overlays-alertdialog",
    docs: {
      description: {
        component: "Alert Dialog using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AlertDialog" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AlertDialog",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
        { name: "message", expression: '"Your ride is ready"' },
      ],
      explicit: [],
      defaults: { acknowledge: '"OK"' },
      imports:
        'import { AlertDialog } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AlertDialog\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  message="Your ride is ready"\n>\n  <Text>Your morning commute</Text>\n</AlertDialog>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="AlertDialog" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AlertDialog",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
        { name: "message", expression: '"Your ride is ready"' },
      ],
      explicit: ["open"],
      defaults: { acknowledge: '"OK"' },
      imports:
        'import { AlertDialog } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<AlertDialog\n  open\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  message="Your ride is ready"\n>\n  <Text>Your morning commute</Text>\n</AlertDialog>',
    },
  },
};
