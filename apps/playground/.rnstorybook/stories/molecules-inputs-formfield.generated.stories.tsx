import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/FormField",
  id: "molecules-inputs-formfield",
  component: getFixture("FormField").component,
  args: { ...{}, ...getFixture("FormField").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    error: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    helper: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-formfield",
    docs: {
      description: {
        component:
          "Groups a field label, input content and validation message.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FormField" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormField",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "error", expression: '"Example error"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { FormField } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<FormField\n  label="Book ride"\n  error="Example error"\n>\n  <Text>Your morning commute</Text>\n</FormField>',
    },
  },
};
export const Example1: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => <InteractiveExample name="FormField" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormField",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "error", expression: '"Example error"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["error"],
      defaults: {},
      imports:
        'import { FormField } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<FormField\n  label="Book ride"\n  error="Choose a valid pickup point"\n>\n  <Text>Your morning commute</Text>\n</FormField>',
    },
  },
};
