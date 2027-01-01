import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/CollapsibleHeader",
  id: "organisms-additions-collapsibleheader",
  component: getFixture("CollapsibleHeader").component,
  args: {
    ...{ initiallyExpanded: true },
    ...getFixture("CollapsibleHeader").props,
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
    initiallyExpanded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-collapsibleheader",
    docs: {
      description: {
        component: "Collapsible Header using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CollapsibleHeader" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CollapsibleHeader",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { initiallyExpanded: "true" },
      imports:
        'import { CollapsibleHeader } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CollapsibleHeader\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</CollapsibleHeader>',
    },
  },
};
