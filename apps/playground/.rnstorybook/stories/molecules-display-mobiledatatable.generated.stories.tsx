import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/MobileDataTable",
  id: "molecules-display-mobiledatatable",
  component: getFixture("MobileDataTable").component,
  args: { ...{}, ...getFixture("MobileDataTable").props },
  argTypes: {
    columns: {
      control: false,
      description: "",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    rows: {
      control: false,
      description: "",
      type: { name: "other", value: "string[][]", required: true },
      table: { type: { summary: "string[][]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-mobiledatatable",
    docs: {
      description: {
        component: "Mobile Data Table using the supplied columns.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MobileDataTable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MobileDataTable",
      fields: [
        { name: "columns", expression: '["Example columns"]' },
        { name: "rows", expression: '[["Example rows"]]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MobileDataTable } from "@orrb/pulse";',
      setup: "",
      code: '<MobileDataTable columns={["Example columns"]} rows={[["Example rows"]]} />',
    },
  },
};
