import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/SelectWithCRUD",
  id: "organisms-reference-data-selectwithcrud",
  component: getFixture("SelectWithCRUD").component,
  args: {
    ...{ label: "Select item", disabled: false },
    ...getFixture("SelectWithCRUD").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Select item"' },
      },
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
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "CrudOption[]", required: true },
      table: { type: { summary: "CrudOption[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(value: string) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(value: string) => void" },
      },
    },
    onAddNew: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((label: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((label: string) => void) | undefined" },
      },
    },
    onEdit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((option: CrudOption) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((option: CrudOption) => void) | undefined" },
      },
    },
    onDelete: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((option: CrudOption) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((option: CrudOption) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-selectwithcrud",
    docs: {
      description: {
        component: "Select With CRUD using the supplied label, options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SelectWithCRUD" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectWithCRUD",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "label", expression: '"Commute"' },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "onAddNew", expression: "()=>undefined" },
        { name: "onEdit", expression: "()=>undefined" },
        { name: "onDelete", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { label: '"Select item"', disabled: "false" },
      imports: 'import { SelectWithCRUD } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithCRUD\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  label="Commute"\n  value="morning"\n  onChange={() => undefined}\n  onAddNew={() => undefined}\n  onEdit={() => undefined}\n  onDelete={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SelectWithCRUD" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectWithCRUD",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "label", expression: '"Commute"' },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "onAddNew", expression: "()=>undefined" },
        { name: "onEdit", expression: "()=>undefined" },
        { name: "onDelete", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { label: '"Select item"', disabled: "false" },
      imports: 'import { SelectWithCRUD } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithCRUD\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  label="Commute"\n  value="morning"\n  onChange={() => undefined}\n  onAddNew={() => undefined}\n  onEdit={() => undefined}\n  onDelete={() => undefined}\n  disabled\n/>',
    },
  },
};
