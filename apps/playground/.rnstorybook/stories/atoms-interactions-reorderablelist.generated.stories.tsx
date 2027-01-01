import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/ReorderableList",
  id: "atoms-interactions-reorderablelist",
  component: getFixture("ReorderableList").component,
  args: { ...{}, ...getFixture("ReorderableList").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: { name: "other", value: "T[]", required: true },
      table: { type: { summary: "T[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(items: T[]) => void", required: true },
      table: { category: "Events", type: { summary: "(items: T[]) => void" } },
    },
    renderItem: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(item: T) => React.ReactNode",
        required: true,
      },
      table: { type: { summary: "(item: T) => React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-reorderablelist",
    docs: {
      description: { component: "Reorderable List using the supplied items." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ReorderableList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ReorderableList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"ride-1",label:"Morning ride"},{id:"ride-2",label:"Evening ride"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
        { name: "renderItem", expression: "()=>exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { ReorderableList } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<ReorderableList\n  items={[{id:"ride-1",label:"Morning ride"},{id:"ride-2",label:"Evening ride"}]}\n  onChange={() => undefined}\n  renderItem={()=>exampleNode}\n/>',
    },
  },
};
