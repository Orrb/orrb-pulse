import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/CustomRowExpandByCell",
  id: "organisms-reference-data-customrowexpandbycell",
  component: getFixture("CustomRowExpandByCell").component,
  args: {
    ...{ defaultOpen: false },
    ...getFixture("CustomRowExpandByCell").props,
  },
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
    pulseDocId: "organisms-reference-data-customrowexpandbycell",
    docs: {
      description: {
        component:
          "Custom Row Expand By Cell using the supplied label, children.",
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
    <InteractiveExample name="CustomRowExpandByCell" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CustomRowExpandByCell",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { defaultOpen: "false" },
      imports:
        'import { CustomRowExpandByCell } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CustomRowExpandByCell\n  label="Book ride"\n>\n  <Text>Your morning commute</Text>\n</CustomRowExpandByCell>',
    },
  },
};
export const Example1: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => (
    <InteractiveExample name="CustomRowExpandByCell" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CustomRowExpandByCell",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["defaultOpen"],
      defaults: { defaultOpen: "false" },
      imports:
        'import { CustomRowExpandByCell } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<CustomRowExpandByCell\n  label="Book ride"\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</CustomRowExpandByCell>',
    },
  },
};
