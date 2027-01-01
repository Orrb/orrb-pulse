import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/DataGridToolbar",
  id: "organisms-reference-data-datagridtoolbar",
  component: getFixture("DataGridToolbar").component,
  args: {
    ...{ query: "", sortBy: "" },
    ...getFixture("DataGridToolbar").props,
  },
  argTypes: {
    query: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
      },
    },
    sortBy: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
      },
    },
    onSearch: {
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
    onExport: {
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
    sortOptions: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[] | undefined", required: false },
      table: {
        type: { summary: "Option[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onSort: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-datagridtoolbar",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DataGridToolbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DataGridToolbar",
      fields: [
        { name: "query", expression: '""' },
        { name: "onSearch", expression: "()=>undefined" },
        { name: "onAdd", expression: "()=>undefined" },
        { name: "onExport", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { query: '""', sortOptions: "[]", sortBy: '""' },
      imports: 'import { DataGridToolbar } from "@orrb/pulse";',
      setup: "",
      code: "<DataGridToolbar\n  onSearch={() => undefined}\n  onAdd={() => undefined}\n  onExport={() => undefined}\n/>",
    },
  },
};
