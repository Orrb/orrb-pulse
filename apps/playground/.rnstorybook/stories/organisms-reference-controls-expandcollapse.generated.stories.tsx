import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Disclosure/ExpandCollapse",
  id: "organisms-reference-controls-expandcollapse",
  component: getFixture("ExpandCollapse").component,
  args: {
    ...{ defaultOpen: false, label: "Details" },
    ...getFixture("ExpandCollapse").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Details"' },
      },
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
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: boolean) => void) | undefined" },
      },
    },
    onClick: {
      control: false,
      description: "",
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
    pulseDocId: "organisms-reference-controls-expandcollapse",
    docs: {
      description: {
        component: "Expand Collapse using the supplied label, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ExpandCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ExpandCollapse",
      fields: [
        { name: "label", expression: '"Ride details"' },
        { name: "children", expression: "exampleNode" },
        { name: "defaultOpen", expression: "true" },
      ],
      explicit: [],
      defaults: { defaultOpen: "false", label: '"Details"' },
      imports:
        'import { ExpandCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ExpandCollapse\n  label="Ride details"\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</ExpandCollapse>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="ExpandCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ExpandCollapse",
      fields: [
        { name: "label", expression: '"Ride details"' },
        { name: "children", expression: "exampleNode" },
        { name: "defaultOpen", expression: "true" },
      ],
      explicit: ["open"],
      defaults: { defaultOpen: "false", label: '"Details"' },
      imports:
        'import { ExpandCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ExpandCollapse\n  label="Ride details"\n  defaultOpen\n  open\n>\n  <Text>Your morning commute</Text>\n</ExpandCollapse>',
    },
  },
};
export const Example2: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => <InteractiveExample name="ExpandCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ExpandCollapse",
      fields: [
        { name: "label", expression: '"Ride details"' },
        { name: "children", expression: "exampleNode" },
        { name: "defaultOpen", expression: "true" },
      ],
      explicit: ["defaultOpen"],
      defaults: { defaultOpen: "false", label: '"Details"' },
      imports:
        'import { ExpandCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ExpandCollapse\n  label="Ride details"\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</ExpandCollapse>',
    },
  },
};
