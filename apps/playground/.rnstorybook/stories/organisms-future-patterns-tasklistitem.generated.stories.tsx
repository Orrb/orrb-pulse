import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/TaskListItem",
  id: "organisms-future-patterns-tasklistitem",
  component: getFixture("TaskListItem").component,
  args: { ...{}, ...getFixture("TaskListItem").props },
  argTypes: {
    item: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; title: string; done: boolean; }",
        required: true,
      },
      table: {
        type: { summary: "{ id: string; title: string; done: boolean; }" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((id: string, done: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string, done: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-tasklistitem",
    docs: {
      description: {
        component:
          "Displays task completion status and exposes a complete/reopen action.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TaskListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TaskListItem",
      fields: [
        {
          name: "item",
          expression: '{id:"1",title:"Review inspection",done:false}',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TaskListItem } from "@orrb/pulse";',
      setup: "",
      code: '<TaskListItem\n  item={{id:"1",title:"Review inspection",done:false}}\n  onChange={() => undefined}\n/>',
    },
  },
};
