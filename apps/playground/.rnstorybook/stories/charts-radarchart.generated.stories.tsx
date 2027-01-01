import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/RadarChart",
  id: "charts-radarchart",
  component: getFixture("RadarChart").component,
  args: {
    ...{ max: 100, label: "Ride quality" },
    ...getFixture("RadarChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Ride quality"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "100" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-radarchart",
    docs: {
      description: { component: "Radar Chart using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RadarChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RadarChart",
      fields: [
        {
          name: "data",
          expression:
            '[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]',
        },
      ],
      explicit: [],
      defaults: { max: "100", label: '"Ride quality"' },
      imports: 'import { RadarChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<RadarChart\n  data={[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]}\n/>',
    },
  },
};
