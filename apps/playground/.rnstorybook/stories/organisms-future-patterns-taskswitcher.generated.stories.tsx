import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/TaskSwitcher",
  id: "organisms-future-patterns-taskswitcher",
  component: getFixture("TaskSwitcher").component,
  args: { ...{}, ...getFixture("TaskSwitcher").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    tasks: {
      control: false,
      description: "",
      type: { name: "other", value: "SwitchableTask[]", required: true },
      table: { type: { summary: "SwitchableTask[]" } },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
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
    pulseDocId: "organisms-future-patterns-taskswitcher",
    docs: {
      description: {
        component:
          "Allows selection from a list of tasks with supporting details.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TaskSwitcher" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TaskSwitcher",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"1",title:"Review inspection",detail:"Due today"},{id:"2",title:"Approve schedule",detail:"Due tomorrow"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TaskSwitcher } from "@orrb/pulse";',
      setup: "",
      code: '<TaskSwitcher\n  tasks={[{id:"1",title:"Review inspection",detail:"Due today"},{id:"2",title:"Approve schedule",detail:"Due tomorrow"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No tasks",
  args: { tasks: [] },
  render: (args) => <InteractiveExample name="TaskSwitcher" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TaskSwitcher",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"1",title:"Review inspection",detail:"Due today"},{id:"2",title:"Approve schedule",detail:"Due tomorrow"}]',
        },
      ],
      explicit: ["tasks"],
      defaults: {},
      imports: 'import { TaskSwitcher } from "@orrb/pulse";',
      setup: "",
      code: "<TaskSwitcher tasks={[]} />",
    },
  },
};
