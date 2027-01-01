import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideCreationStepper",
  id: "rides-ridecreationstepper",
  component: getFixture("RideCreationStepper").component,
  args: { ...{}, ...getFixture("RideCreationStepper").props },
  argTypes: {
    current: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridecreationstepper",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideCreationStepper" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideCreationStepper",
      fields: [{ name: "current", expression: "1" }],
      explicit: [],
      defaults: {},
      imports: 'import { RideCreationStepper } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideCreationStepper current={1} />",
    },
  },
};
