import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/GanttChartV2",
  id: "charts-ganttchartv2",
  component: getFixture("GanttChartV2").component,
  args: {
    ...{ title: "Project timeline" },
    ...getFixture("GanttChartV2").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Project timeline"' },
      },
    },
    selected: {
      control: "text",
      description: "Shows the selected state.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    tasks: {
      control: false,
      description: "",
      type: { name: "other", value: "GanttTaskV2[]", required: true },
      table: { type: { summary: "GanttTaskV2[]" } },
    },
    onSelect: {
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
    pulseDocId: "charts-ganttchartv2",
    docs: {
      description: {
        component:
          "Displays task time intervals and completion percentages with accessible labels and optional selection.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="GanttChartV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GanttChartV2",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}]',
        },
        { name: "title", expression: '"Delivery plan"' },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { title: '"Project timeline"' },
      imports: 'import { GanttChartV2 } from "@orrb/pulse-charts";',
      setup: "",
      code: '<GanttChartV2\n  tasks={[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}]}\n  title="Delivery plan"\n  onSelect={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Empty timeline",
  args: { tasks: [] },
  render: (args) => <InteractiveExample name="GanttChartV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GanttChartV2",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}]',
        },
        { name: "title", expression: '"Delivery plan"' },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: ["tasks"],
      defaults: { title: '"Project timeline"' },
      imports: 'import { GanttChartV2 } from "@orrb/pulse-charts";',
      setup: "",
      code: '<GanttChartV2 tasks={[]} title="Delivery plan" onSelect={() => undefined} />',
    },
  },
};
export const Example2: Story = {
  name: "Selected task",
  args: { selected: "2" },
  render: (args) => <InteractiveExample name="GanttChartV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GanttChartV2",
      fields: [
        {
          name: "tasks",
          expression:
            '[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}]',
        },
        { name: "title", expression: '"Delivery plan"' },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: ["selected"],
      defaults: { title: '"Project timeline"' },
      imports: 'import { GanttChartV2 } from "@orrb/pulse-charts";',
      setup: "",
      code: '<GanttChartV2\n  tasks={[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}]}\n  title="Delivery plan"\n  onSelect={() => undefined}\n  selected="2"\n/>',
    },
  },
};
