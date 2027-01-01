import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Molecules/Lists/ListItem",
  id: "molecules-display-listitem",
  component: getFixture("ListItem").component,
  args: { ...{}, ...getFixture("ListItem").props },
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
      table: { type: { summary: "boolean | undefined" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    leading: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Content before the input.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    trailing: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Content after the input.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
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
    pulseDocId: "molecules-display-listitem",
    docs: {
      description: {
        component:
          "Displays a row of content with optional supporting details and actions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ListItem",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ListItem } from "@orrb/pulse";',
      setup: "",
      code: '<ListItem title="Your upcoming commute" onPress={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="ListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ListItem",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { ListItem } from "@orrb/pulse";',
      setup: "",
      code: '<ListItem title="Your upcoming commute" onPress={() => undefined} disabled />',
    },
  },
};
