import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/DataGridComparison",
  id: "organisms-reference-patterns-datagridcomparison",
  component: getFixture("DataGridComparison").component,
  args: {
    ...{ showUnchanged: false },
    ...getFixture("DataGridComparison").props,
  },
  argTypes: {
    columns: {
      control: false,
      description: "",
      type: { name: "other", value: "GridColumn[]", required: true },
      table: { type: { summary: "GridColumn[]" } },
    },
    before: {
      control: false,
      description: "",
      type: { name: "other", value: "GridRow[]", required: true },
      table: { type: { summary: "GridRow[]" } },
    },
    after: {
      control: false,
      description: "",
      type: { name: "other", value: "GridRow[]", required: true },
      table: { type: { summary: "GridRow[]" } },
    },
    showUnchanged: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-datagridcomparison",
    docs: {
      description: {
        component: "Data Grid Comparison using the supplied columns.",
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
    <InteractiveExample name="DataGridComparison" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DataGridComparison",
      fields: [
        { name: "columns", expression: '[{key:"seats",label:"Seats"}]' },
        { name: "before", expression: '[{id:"Ride 1",seats:3}]' },
        { name: "after", expression: '[{id:"Ride 1",seats:2}]' },
      ],
      explicit: [],
      defaults: { showUnchanged: "false" },
      imports: 'import { DataGridComparison } from "@orrb/pulse";',
      setup: "",
      code: '<DataGridComparison\n  columns={[{key:"seats",label:"Seats"}]}\n  before={[{id:"Ride 1",seats:3}]}\n  after={[{id:"Ride 1",seats:2}]}\n/>',
    },
  },
};
