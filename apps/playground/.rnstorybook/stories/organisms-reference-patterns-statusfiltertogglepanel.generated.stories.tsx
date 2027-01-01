import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/StatusFilterTogglePanel",
  id: "organisms-reference-patterns-statusfiltertogglepanel",
  component: getFixture("StatusFilterTogglePanel").component,
  args: {
    ...{ defaultStatus: "all", showTotal: true, totalLabel: "All" },
    ...getFixture("StatusFilterTogglePanel").props,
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
    pulseDocId: "organisms-reference-patterns-statusfiltertogglepanel",
    docs: {
      description: {
        component:
          "Compatibility name for StatusFilterBar. Uses the shared component implementation.",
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
    <InteractiveExample name="StatusFilterTogglePanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "StatusFilterTogglePanel",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","label":"Book ride"}]',
        },
      ],
      explicit: [],
      defaults: {
        defaultStatus: '"all"',
        showTotal: "true",
        totalLabel: '"All"',
      },
      imports: 'import { StatusFilterTogglePanel } from "@orrb/pulse";',
      setup: "",
      code: '<StatusFilterTogglePanel items={[{"id":"example-1","label":"Book ride"}]} />',
    },
  },
};
export const Example1: Story = {
  name: "Show total off",
  args: { showTotal: false },
  render: (args) => (
    <InteractiveExample name="StatusFilterTogglePanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "StatusFilterTogglePanel",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","label":"Book ride"}]',
        },
      ],
      explicit: ["showTotal"],
      defaults: {
        defaultStatus: '"all"',
        showTotal: "true",
        totalLabel: '"All"',
      },
      imports: 'import { StatusFilterTogglePanel } from "@orrb/pulse";',
      setup: "",
      code: '<StatusFilterTogglePanel items={[{"id":"example-1","label":"Book ride"}]} showTotal={false} />',
    },
  },
};
