import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/HeatMap",
  id: "charts-heatmap",
  component: getFixture("HeatMap").component,
  args: { ...{ label: "Commute demand" }, ...getFixture("HeatMap").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Commute demand"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "HeatCell[]", required: true },
      table: { type: { summary: "HeatCell[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-heatmap",
    docs: {
      description: { component: "Heat Map using the supplied data, label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="HeatMap" args={args} />,
  parameters: {
    pulseUsage: {
      name: "HeatMap",
      fields: [
        {
          name: "data",
          expression:
            '[{row:"Morning",column:"Mon",value:8},{row:"Morning",column:"Tue",value:13},{row:"Evening",column:"Mon",value:5},{row:"Evening",column:"Tue",value:9}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Commute demand"' },
      imports: 'import { HeatMap } from "@orrb/pulse-charts";',
      setup: "",
      code: '<HeatMap\n  data={[{row:"Morning",column:"Mon",value:8},{row:"Morning",column:"Tue",value:13},{row:"Evening",column:"Mon",value:5},{row:"Evening",column:"Tue",value:9}]}\n/>',
    },
  },
};
