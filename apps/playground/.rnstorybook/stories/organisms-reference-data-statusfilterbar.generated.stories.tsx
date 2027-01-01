import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/StatusFilterBar",
  id: "organisms-reference-data-statusfilterbar",
  component: getFixture("StatusFilterBar").component,
  args: {
    ...{ defaultStatus: "all", showTotal: true, totalLabel: "All" },
    ...getFixture("StatusFilterBar").props,
  },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: { name: "other", value: "StatusFilterItem[]", required: true },
      table: { type: { summary: "StatusFilterItem[]" } },
    },
    activeStatus: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultStatus: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"all"' },
      },
    },
    showTotal: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    totalCount: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    totalLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"All"' },
      },
    },
    onStatusChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-statusfilterbar",
    docs: {
      description: { component: "Status Filter Bar using the supplied items." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StatusFilterBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusFilterBar",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"active",label:"Active",count:3},{id:"completed",label:"Completed",count:8}]',
        },
      ],
      explicit: [],
      defaults: {
        defaultStatus: '"all"',
        showTotal: "true",
        totalLabel: '"All"',
      },
      imports: 'import { StatusFilterBar } from "@orrb/pulse";',
      setup: "",
      code: '<StatusFilterBar\n  items={[{id:"active",label:"Active",count:3},{id:"completed",label:"Completed",count:8}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Show total off",
  args: { showTotal: false },
  render: (args) => <InteractiveExample name="StatusFilterBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusFilterBar",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"active",label:"Active",count:3},{id:"completed",label:"Completed",count:8}]',
        },
      ],
      explicit: ["showTotal"],
      defaults: {
        defaultStatus: '"all"',
        showTotal: "true",
        totalLabel: '"All"',
      },
      imports: 'import { StatusFilterBar } from "@orrb/pulse";',
      setup: "",
      code: '<StatusFilterBar\n  items={[{id:"active",label:"Active",count:3},{id:"completed",label:"Completed",count:8}]}\n  showTotal={false}\n/>',
    },
  },
};
