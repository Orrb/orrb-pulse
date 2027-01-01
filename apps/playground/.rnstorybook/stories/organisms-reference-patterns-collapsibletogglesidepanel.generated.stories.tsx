import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/CollapsibleToggleSidePanel",
  id: "organisms-reference-patterns-collapsibletogglesidepanel",
  component: getFixture("CollapsibleToggleSidePanel").component,
  args: {
    ...{ defaultOpen: false },
    ...getFixture("CollapsibleToggleSidePanel").props,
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
    defaultOpen: {
      control: "boolean",
      description: "Initial expanded or open state.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-collapsibletogglesidepanel",
    docs: {
      description: {
        component:
          "Collapsible Toggle Side Panel using the supplied title, children.",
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
    <InteractiveExample name="CollapsibleToggleSidePanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleToggleSidePanel",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { defaultOpen: "false" },
      imports:
        'import { CollapsibleToggleSidePanel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleToggleSidePanel\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</CollapsibleToggleSidePanel>',
    },
  },
};
export const Example1: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => (
    <InteractiveExample name="CollapsibleToggleSidePanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CollapsibleToggleSidePanel",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["defaultOpen"],
      defaults: { defaultOpen: "false" },
      imports:
        'import { CollapsibleToggleSidePanel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleToggleSidePanel\n  title="Your upcoming commute"\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</CollapsibleToggleSidePanel>',
    },
  },
};
