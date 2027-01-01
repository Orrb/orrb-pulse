import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/SelectWithActionButton",
  id: "organisms-reference-controls-selectwithactionbutton",
  component: getFixture("SelectWithActionButton").component,
  args: {
    ...{ actionLabel: "Add" },
    ...getFixture("SelectWithActionButton").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
      table: { type: { summary: "string | undefined" } },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    actionLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Add"' },
      },
    },
    actionDisabled: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onActionClick: {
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
    buttonProps: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "ButtonProps | undefined",
        required: false,
      },
      table: { type: { summary: "ButtonProps | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-selectwithactionbutton",
    docs: {
      description: {
        component:
          "Select With Action Button using the supplied label, options, value.",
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
    <InteractiveExample name="SelectWithActionButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SelectWithActionButton",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { actionLabel: '"Add"' },
      imports: 'import { SelectWithActionButton } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithActionButton\n  label="Book ride"\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="SelectWithActionButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SelectWithActionButton",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: { actionLabel: '"Add"' },
      imports: 'import { SelectWithActionButton } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithActionButton\n  label="Book ride"\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n  disabled\n/>',
    },
  },
};
