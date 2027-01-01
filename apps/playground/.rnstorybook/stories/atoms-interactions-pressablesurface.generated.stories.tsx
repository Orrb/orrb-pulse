import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Gestures/PressableSurface",
  id: "atoms-interactions-pressablesurface",
  component: getFixture("PressableSurface").component,
  args: { ...{ disabled: false }, ...getFixture("PressableSurface").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-pressablesurface",
    docs: {
      description: {
        component: "Pressable Surface using the supplied label, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PressableSurface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PressableSurface",
      fields: [
        { name: "onPress", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { disabled: "false" },
      imports:
        'import { PressableSurface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PressableSurface\n  onPress={() => undefined}\n  label="Book ride"\n>\n  <Text>Your morning commute</Text>\n</PressableSurface>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="PressableSurface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PressableSurface",
      fields: [
        { name: "onPress", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["disabled"],
      defaults: { disabled: "false" },
      imports:
        'import { PressableSurface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PressableSurface\n  onPress={() => undefined}\n  label="Book ride"\n  disabled\n>\n  <Text>Your morning commute</Text>\n</PressableSurface>',
    },
  },
};
