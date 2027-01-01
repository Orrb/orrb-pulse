import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/BoxPlot",
  id: "charts-boxplot",
  component: getFixture("BoxPlot").component,
  args: {
    ...{ label: "Ride duration distribution" },
    ...getFixture("BoxPlot").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Ride duration distribution"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "BoxPlotPoint[]", required: true },
      table: { type: { summary: "BoxPlotPoint[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-boxplot",
    docs: {
      description: { component: "Box Plot using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="BoxPlot" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BoxPlot",
      fields: [
        {
          name: "data",
          expression:
            '[{label:"Mon",min:15,q1:20,median:25,q3:32,max:42},{label:"Tue",min:12,q1:18,median:28,q3:34,max:46}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Ride duration distribution"' },
      imports: 'import { BoxPlot } from "@orrb/pulse-charts";',
      setup: "",
      code: '<BoxPlot\n  data={[{label:"Mon",min:15,q1:20,median:25,q3:32,max:42},{label:"Tue",min:12,q1:18,median:28,q3:34,max:46}]}\n/>',
    },
  },
};
