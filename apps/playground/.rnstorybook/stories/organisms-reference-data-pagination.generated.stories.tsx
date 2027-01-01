import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/Pagination",
  id: "organisms-reference-data-pagination",
  component: getFixture("Pagination").component,
  args: {
    ...{ defaultPage: 1, pageSize: 10 },
    ...getFixture("Pagination").props,
  },
  argTypes: {
    totalCount: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    page: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    defaultPage: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((page: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((page: number) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-pagination",
    docs: {
      description: { component: "Navigates a collection one page at a time." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Pagination" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Pagination",
      fields: [
        { name: "totalCount", expression: "28" },
        { name: "pageSize", expression: "10" },
      ],
      explicit: [],
      defaults: { defaultPage: "1", pageSize: "10" },
      imports: 'import { Pagination } from "@orrb/pulse";',
      setup: "",
      code: "<Pagination totalCount={28} />",
    },
  },
};
