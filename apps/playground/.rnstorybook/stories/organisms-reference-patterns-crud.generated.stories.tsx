import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/CRUD",
  id: "organisms-reference-patterns-crud",
  component: getFixture("CRUD").component,
  args: { ...{}, ...getFixture("CRUD").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
    onAdd: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((data: FormValue) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((data: FormValue) => void) | undefined" },
      },
    },
    onEdit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((row: GridRow, data: FormValue) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary: "((row: GridRow, data: FormValue) => void) | undefined",
        },
      },
    },
    onDelete: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((row: GridRow) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((row: GridRow) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-crud",
    docs: {
      description: { component: "CRUD using the supplied title, columns." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CRUD" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CRUD",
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
        { name: "title", expression: '"Saved routes"' },
        { name: "onAdd", expression: "()=>undefined" },
        { name: "onEdit", expression: "()=>undefined" },
        { name: "onDelete", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CRUD } from "@orrb/pulse";',
      setup: "",
      code: '<CRUD\n  columns={[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]}\n  rows={[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}\n  title="Saved routes"\n  onAdd={() => undefined}\n  onEdit={() => undefined}\n  onDelete={() => undefined}\n/>',
    },
  },
};
