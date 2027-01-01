import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/EstimatedArrivalIndicator",
  id: "mobile-media-location-estimatedarrivalindicator",
  component: getFixture("EstimatedArrivalIndicator").component,
  args: { ...{}, ...getFixture("EstimatedArrivalIndicator").props },
  argTypes: {
    minutes: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-estimatedarrivalindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="EstimatedArrivalIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EstimatedArrivalIndicator",
      fields: [{ name: "minutes", expression: "42" }],
      explicit: [],
      defaults: {},
      imports: 'import { EstimatedArrivalIndicator } from "@orrb/pulse";',
      setup: "",
      code: "<EstimatedArrivalIndicator minutes={42} />",
    },
  },
};
