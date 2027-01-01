import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ChartStatusCard",
  id: "charts-chartstatuscard",
  component: getFixture("ChartStatusCard").component,
  args: { ...{}, ...getFixture("ChartStatusCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string | number", required: true },
      table: { type: { summary: "string | number" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    change: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "charts-chartstatuscard",
    docs: {
      description: {
        component:
          "Chart Status Card using the supplied title, value, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChartStatusCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChartStatusCard",
      fields: [
        { name: "title", expression: '"On time"' },
        { name: "value", expression: '"98%"' },
        { name: "change", expression: "2" },
        { name: "description", expression: '"Compared with last week"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ChartStatusCard } from "@orrb/pulse-charts";',
      setup: "",
      code: '<ChartStatusCard\n  title="On time"\n  value="98%"\n  change={2}\n  description="Compared with last week"\n/>',
    },
  },
};
