import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/UserAvailabilityIndicator",
  id: "rides-useravailabilityindicator",
  component: getFixture("UserAvailabilityIndicator").component,
  args: { ...{}, ...getFixture("UserAvailabilityIndicator").props },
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
    pulseDocId: "rides-useravailabilityindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="UserAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "UserAvailabilityIndicator",
      fields: [{ name: "available", expression: "false" }],
      explicit: [],
      defaults: {},
      imports: 'import { UserAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<UserAvailabilityIndicator available={false} />",
    },
  },
};
