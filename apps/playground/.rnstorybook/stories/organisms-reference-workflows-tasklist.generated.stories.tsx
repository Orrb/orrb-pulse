import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/TaskList",
  id: "organisms-reference-workflows-tasklist",
  component: getFixture("TaskList").component,
  args: { ...{}, ...getFixture("TaskList").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; title: string; done: boolean; }[]",
        required: true,
      },
      table: {
        type: { summary: "{ id: string; title: string; done: boolean; }[]" },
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
    pulseDocId: "organisms-reference-workflows-tasklist",
    docs: { description: { component: "Task List using the supplied items." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TaskList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TaskList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"1",title:"Confirm pickup",done:false},{id:"2",title:"Review ride fare",done:true}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TaskList } from "@orrb/pulse";',
      setup: "",
      code: '<TaskList\n  items={[{id:"1",title:"Confirm pickup",done:false},{id:"2",title:"Review ride fare",done:true}]}\n/>',
    },
  },
};
