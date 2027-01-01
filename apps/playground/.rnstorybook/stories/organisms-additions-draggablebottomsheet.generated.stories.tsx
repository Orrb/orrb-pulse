import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/DraggableBottomSheet",
  id: "organisms-additions-draggablebottomsheet",
  component: getFixture("DraggableBottomSheet").component,
  args: {
    ...{ dismissible: true },
    ...getFixture("DraggableBottomSheet").props,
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
    dismissible: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    fullScreen: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    snapPoints: {
      control: false,
      description: "",
      type: { name: "other", value: "number[] | undefined", required: false },
      table: {
        type: { summary: "number[] | undefined" },
        defaultValue: { summary: "[0.4, 0.75, 0.94]" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-draggablebottomsheet",
    docs: {
      description: {
        component: "Draggable Bottom Sheet using the supplied title, children.",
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
    <InteractiveExample name="DraggableBottomSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DraggableBottomSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { dismissible: "true", snapPoints: "[0.4, 0.75, 0.94]" },
      imports:
        'import { DraggableBottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<DraggableBottomSheet\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</DraggableBottomSheet>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="DraggableBottomSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DraggableBottomSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["open"],
      defaults: { dismissible: "true", snapPoints: "[0.4, 0.75, 0.94]" },
      imports:
        'import { DraggableBottomSheet } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<DraggableBottomSheet\n  open\n  onClose={() => undefined}\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</DraggableBottomSheet>',
    },
  },
};
