import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/DataGridWidget",
  id: "organisms-reference-data-datagridwidget",
  component: getFixture("DataGridWidget").component,
  args: {
    ...{
      searchable: true,
      sortable: true,
      pageSize: 10,
      emptyMessage: "No records found",
    },
    ...getFixture("DataGridWidget").props,
  },
  argTypes: {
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
    searchable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    sortable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    pageSize: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "10" },
      },
    },
    emptyMessage: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"No records found"' },
      },
    },
    selectedIds: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
    defaultSelectedIds: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onSelectionChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((ids: string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((ids: string[]) => void) | undefined" },
      },
    },
    onRowPress: {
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
    onExport: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((rows: GridRow[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((rows: GridRow[]) => void) | undefined" },
      },
    },
    onAdd: {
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
    pulseDocId: "organisms-reference-data-datagridwidget",
    docs: {
      description: {
        component:
          "Compatibility name for DataGrid. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DataGridWidget" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DataGridWidget",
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
      ],
      explicit: [],
      defaults: {
        searchable: "true",
        sortable: "true",
        pageSize: "10",
        defaultSelectedIds: "[]",
        emptyMessage: '"No records found"',
      },
      imports: 'import { DataGridWidget } from "@orrb/pulse";',
      setup: "",
      code: '<DataGridWidget\n  columns={[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]}\n  rows={[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Searchable off",
  args: { searchable: false },
  render: (args) => <InteractiveExample name="DataGridWidget" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DataGridWidget",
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
      ],
      explicit: ["searchable"],
      defaults: {
        searchable: "true",
        sortable: "true",
        pageSize: "10",
        defaultSelectedIds: "[]",
        emptyMessage: '"No records found"',
      },
      imports: 'import { DataGridWidget } from "@orrb/pulse";',
      setup: "",
      code: '<DataGridWidget\n  columns={[{key:"route",label:"Route"},{key:"seats",label:"Seats"}]}\n  rows={[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}\n  searchable={false}\n/>',
    },
  },
};
