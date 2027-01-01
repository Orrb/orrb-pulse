import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/GanttChart",
  id: "charts-ganttchart",
  component: getFixture("GanttChart").component,
  args: {
    ...{ label: "Commute schedule", unit: "hours" },
    ...getFixture("GanttChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Commute schedule"' },
      },
    },
    tasks: {
      control: false,
      description: "",
      type: { name: "other", value: "GanttTask[]", required: true },
      table: { type: { summary: "GanttTask[]" } },
    },
    unit: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"hours"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-ganttchart",
    docs: {
      description: { component: "Gantt Chart using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="GanttChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GanttChart",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"pickup",label:"Pickup",start:0,end:1,progress:100},{id:"trip",label:"Commute",start:1,end:5,progress:70},{id:"drop",label:"Drop-off",start:5,end:6,progress:0}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Commute schedule"', unit: '"hours"' },
      imports: 'import { GanttChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<GanttChart\n  tasks={[{id:"pickup",label:"Pickup",start:0,end:1,progress:100},{id:"trip",label:"Commute",start:1,end:5,progress:70},{id:"drop",label:"Drop-off",start:5,end:6,progress:0}]}\n/>',
    },
  },
};
