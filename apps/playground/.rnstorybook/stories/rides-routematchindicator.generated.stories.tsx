import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RouteMatchIndicator",
  id: "rides-routematchindicator",
  component: getFixture("RouteMatchIndicator").component,
  args: { ...{}, ...getFixture("RouteMatchIndicator").props },
  argTypes: {
    percent: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-routematchindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RouteMatchIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RouteMatchIndicator",
      fields: [{ name: "percent", expression: "85" }],
      explicit: [],
      defaults: {},
      imports: 'import { RouteMatchIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RouteMatchIndicator percent={85} />",
    },
  },
};
