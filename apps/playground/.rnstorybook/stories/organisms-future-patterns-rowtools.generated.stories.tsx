import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/RowTools",
  id: "organisms-future-patterns-rowtools",
  component: getFixture("RowTools").component,
  args: { ...{}, ...getFixture("RowTools").props },
  argTypes: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-rowtools",
    docs: {
      description: {
        component:
          "Displays typed, configurable row actions with disabled and destructive states.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RowTools" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RowTools",
      fields: [
        {
          name: "actions",
          expression:
            '[{id:"edit",label:"Edit"},{id:"archive",label:"Archive"},{id:"delete",label:"Delete",destructive:true}]',
        },
        { name: "onAction", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RowTools } from "@orrb/pulse";',
      setup: "",
      code: '<RowTools\n  actions={[{id:"edit",label:"Edit"},{id:"archive",label:"Archive"},{id:"delete",label:"Delete",destructive:true}]}\n  onAction={() => undefined}\n/>',
    },
  },
};
