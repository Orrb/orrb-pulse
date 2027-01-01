import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/Tab",
  id: "organisms-reference-controls-tab",
  component: getFixture("Tab").component,
  args: { ...{ selected: false }, ...getFixture("Tab").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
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
    pulseDocId: "organisms-reference-controls-tab",
    docs: { description: { component: "Tab using the supplied label." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Tab" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tab",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { selected: "false" },
      imports: 'import { Tab } from "@orrb/pulse";',
      setup: "",
      code: '<Tab label="Book ride" onPress={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="Tab" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tab",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["selected"],
      defaults: { selected: "false" },
      imports: 'import { Tab } from "@orrb/pulse";',
      setup: "",
      code: '<Tab label="Book ride" selected onPress={() => undefined} />',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Tab" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tab",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: { selected: "false" },
      imports: 'import { Tab } from "@orrb/pulse";',
      setup: "",
      code: '<Tab label="Book ride" onPress={() => undefined} disabled />',
    },
  },
};
