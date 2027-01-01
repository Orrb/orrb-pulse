import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ScatterChart",
  id: "charts-scatterchart",
  component: getFixture("ScatterChart").component,
  args: {
    ...{ label: "Distance and duration", showGrid: true },
    ...getFixture("ScatterChart").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Distance and duration"' },
      },
    },
    data: {
      control: false,
      description: "",
      type: { name: "other", value: "ScatterPoint[]", required: true },
      table: { type: { summary: "ScatterPoint[]" } },
    },
    showGrid: {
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
    pulseDocId: "charts-scatterchart",
    docs: {
      description: {
        component: "Scatter Chart using the supplied data, label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ScatterChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScatterChart",
      fields: [
        {
          name: "data",
          expression:
            '[{x:7,y:19,label:"Mon"},{x:12,y:26,label:"Tue"},{x:19,y:42,label:"Wed"},{x:25,y:52,label:"Thu"}]',
        },
      ],
      explicit: [],
      defaults: { label: '"Distance and duration"', showGrid: "true" },
      imports: 'import { ScatterChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ScatterChart\n  data={[{x:7,y:19,label:"Mon"},{x:12,y:26,label:"Tue"},{x:19,y:42,label:"Wed"},{x:25,y:52,label:"Thu"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Show grid off",
  args: { showGrid: false },
  render: (args) => <InteractiveExample name="ScatterChart" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScatterChart",
      fields: [
        {
          name: "data",
          expression:
            '[{x:7,y:19,label:"Mon"},{x:12,y:26,label:"Tue"},{x:19,y:42,label:"Wed"},{x:25,y:52,label:"Thu"}]',
        },
      ],
      explicit: ["showGrid"],
      defaults: { label: '"Distance and duration"', showGrid: "true" },
      imports: 'import { ScatterChart } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ScatterChart\n  data={[{x:7,y:19,label:"Mon"},{x:12,y:26,label:"Tue"},{x:19,y:42,label:"Wed"},{x:25,y:52,label:"Thu"}]}\n  showGrid={false}\n/>',
    },
  },
};
