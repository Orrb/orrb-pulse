import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ScorePlot",
  id: "charts-scoreplot",
  component: getFixture("ScorePlot").component,
  args: {
    ...{ label: "Match scores", threshold: 70 },
    ...getFixture("ScorePlot").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Match scores"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "SeriesPoint[]", required: true },
      table: { type: { summary: "SeriesPoint[]" } },
    },
    threshold: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "70" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-scoreplot",
    docs: {
      description: { component: "Score Plot using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ScorePlot" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScorePlot",
      fields: [
        {
          name: "data",
          expression:
            '[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Match scores"', threshold: "70" },
      imports: 'import { ScorePlot } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ScorePlot\n  data={[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]}\n/>',
    },
  },
};
