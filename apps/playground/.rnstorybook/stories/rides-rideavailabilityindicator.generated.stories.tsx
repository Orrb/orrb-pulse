import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideAvailabilityIndicator",
  id: "rides-rideavailabilityindicator",
  component: getFixture("RideAvailabilityIndicator").component,
  args: { ...{}, ...getFixture("RideAvailabilityIndicator").props },
  argTypes: {
    available: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-rideavailabilityindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideAvailabilityIndicator",
      fields: [{ name: "available", expression: "false" }],
      explicit: [],
      defaults: {},
      imports: 'import { RideAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideAvailabilityIndicator available={false} />",
    },
  },
};
