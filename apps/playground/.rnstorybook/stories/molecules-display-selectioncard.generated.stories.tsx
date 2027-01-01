import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/SelectionCard",
  id: "molecules-display-selectioncard",
  component: getFixture("SelectionCard").component,
  args: { ...{ disabled: false }, ...getFixture("SelectionCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    pulseDocId: "molecules-display-selectioncard",
    docs: {
      description: {
        component: "Selection Card using the supplied title, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SelectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectionCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { disabled: "false" },
      imports: 'import { SelectionCard } from "@orrb/pulse";',
      setup: "",
      code: '<SelectionCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  selected={false}\n  onPress={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="SelectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectionCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["selected"],
      defaults: { disabled: "false" },
      imports: 'import { SelectionCard } from "@orrb/pulse";',
      setup: "",
      code: '<SelectionCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  selected\n  onPress={() => undefined}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SelectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectionCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: { disabled: "false" },
      imports: 'import { SelectionCard } from "@orrb/pulse";',
      setup: "",
      code: '<SelectionCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  selected={false}\n  onPress={() => undefined}\n  disabled\n/>',
    },
  },
};
