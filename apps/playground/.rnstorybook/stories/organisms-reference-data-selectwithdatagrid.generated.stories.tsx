import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/SelectWithDataGrid",
  id: "organisms-reference-data-selectwithdatagrid",
  component: getFixture("SelectWithDataGrid").component,
  args: {
    ...{ label: "Select records", multiple: true },
    ...getFixture("SelectWithDataGrid").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Select records"' },
      },
    },
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    columns: {
      control: false,
      description: "",
      type: { name: "other", value: "GridColumn[]", required: true },
      table: { type: { summary: "GridColumn[]" } },
    },
    rows: {
      control: false,
      description: "",
      type: { name: "other", value: "GridRow[]", required: true },
      table: { type: { summary: "GridRow[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(ids: string[]) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(ids: string[]) => void" },
      },
    },
    multiple: {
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
    pulseDocId: "organisms-reference-data-selectwithdatagrid",
    docs: {
      description: {
        component:
          "Select With Data Grid using the supplied label, columns, value.",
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
    <InteractiveExample name="SelectWithDataGrid" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SelectWithDataGrid",
      fields: [
        {
          name: "columns",
          expression:
            '[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]',
        },
        {
          name: "rows",
          expression:
            '[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]',
        },
        { name: "value", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { label: '"Select records"', multiple: "true" },
      imports: 'import { SelectWithDataGrid } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithDataGrid\n  columns={[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]}\n  rows={[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}\n  value={[]}\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Multiple off",
  args: { multiple: false },
  render: (args) => (
    <InteractiveExample name="SelectWithDataGrid" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SelectWithDataGrid",
      fields: [
        {
          name: "columns",
          expression:
            '[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]',
        },
        {
          name: "rows",
          expression:
            '[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]',
        },
        { name: "value", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["multiple"],
      defaults: { label: '"Select records"', multiple: "true" },
      imports: 'import { SelectWithDataGrid } from "@orrb/pulse";',
      setup: "",
      code: '<SelectWithDataGrid\n  columns={[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]}\n  rows={[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}\n  value={[]}\n  onChange={() => undefined}\n  multiple={false}\n/>',
    },
  },
};
