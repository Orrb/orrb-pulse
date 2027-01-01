import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/BatchActionBar",
  id: "organisms-future-patterns-batchactionbar",
  component: getFixture("BatchActionBar").component,
  args: { ...{}, ...getFixture("BatchActionBar").props },
  argTypes: {
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    actions: {
      control: false,
      description: "",
      type: { name: "other", value: "RowAction[]", required: true },
      table: { type: { summary: "RowAction[]" } },
    },
    onAction: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
    onClear: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-batchactionbar",
    docs: {
      description: {
        component:
          "Displays the current selection count and enables batch actions when records are selected.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="BatchActionBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BatchActionBar",
      fields: [
        { name: "count", expression: "3" },
        {
          name: "actions",
          expression:
            '[{id:"archive",label:"Archive"},{id:"export",label:"Export"}]',
        },
        { name: "onAction", expression: "()=>undefined" },
        { name: "onClear", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { BatchActionBar } from "@orrb/pulse";',
      setup: "",
      code: '<BatchActionBar\n  count={3}\n  actions={[{id:"archive",label:"Archive"},{id:"export",label:"Export"}]}\n  onAction={() => undefined}\n  onClear={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No selection",
  args: { count: 0 },
  render: (args) => <InteractiveExample name="BatchActionBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BatchActionBar",
      fields: [
        { name: "count", expression: "3" },
        {
          name: "actions",
          expression:
            '[{id:"archive",label:"Archive"},{id:"export",label:"Export"}]',
        },
        { name: "onAction", expression: "()=>undefined" },
        { name: "onClear", expression: "()=>undefined" },
      ],
      explicit: ["count"],
      defaults: {},
      imports: 'import { BatchActionBar } from "@orrb/pulse";',
      setup: "",
      code: '<BatchActionBar\n  count={0}\n  actions={[{id:"archive",label:"Archive"},{id:"export",label:"Export"}]}\n  onAction={() => undefined}\n  onClear={() => undefined}\n/>',
    },
  },
};
