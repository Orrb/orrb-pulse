import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/PieChart",
  id: "charts-piechart",
  component: getFixture("PieChart").component,
  args: {
    ...{ label: "Ride distribution", showLegend: true },
    ...getFixture("PieChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Ride distribution"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
    showLegend: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-piechart",
    docs: {
      description: { component: "Pie Chart using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PieChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PieChart",
      fields: [
        {
          name: "data",
          expression:
            '[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Ride distribution"', showLegend: "true" },
      imports: 'import { PieChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<PieChart\n  data={[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Show legend off",
  args: { showLegend: false },
  render: (args) => <InteractiveExample name="PieChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PieChart",
      fields: [
        {
          name: "data",
          expression:
            '[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]',
        },
      ],
      explicit: ["showLegend"],
      defaults: { label: '"Ride distribution"', showLegend: "true" },
      imports: 'import { PieChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<PieChart\n  data={[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]}\n  showLegend={false}\n/>',
    },
  },
};
