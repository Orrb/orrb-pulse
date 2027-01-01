import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/InlineEdit",
  id: "organisms-reference-controls-inlineedit",
  component: getFixture("InlineEdit").component,
  args: {
    ...{ defaultValue: "", placeholder: "Edit value" },
    ...getFixture("InlineEdit").props,
  },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    placeholder: {
      control: "text",
      description: "Hint shown when the field is empty.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Edit value"' },
      },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
      },
    },
    isEditing: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    helperText: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
    onSave: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
    onCancel: {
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
    pulseDocId: "organisms-reference-controls-inlineedit",
    docs: {
      description: { component: "Inline Edit using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="InlineEdit" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineEdit",
      fields: [{ name: "defaultValue", expression: '"Cyber Towers · Gate 2"' }],
      explicit: [],
      defaults: { defaultValue: '""', placeholder: '"Edit value"' },
      imports: 'import { InlineEdit } from "@orrb/pulse";',
      setup: "",
      code: '<InlineEdit defaultValue="Cyber Towers · Gate 2" />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="InlineEdit" args={args} />,
  parameters: {
    pulseUsage: {
      name: "InlineEdit",
      fields: [{ name: "defaultValue", expression: '"Cyber Towers · Gate 2"' }],
      explicit: ["disabled"],
      defaults: { defaultValue: '""', placeholder: '"Edit value"' },
      imports: 'import { InlineEdit } from "@orrb/pulse";',
      setup: "",
      code: '<InlineEdit defaultValue="Cyber Towers · Gate 2" disabled />',
    },
  },
};
