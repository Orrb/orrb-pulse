import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/VehicleVerificationStatus",
  id: "rides-vehicleverificationstatus",
  component: getFixture("VehicleVerificationStatus").component,
  args: { ...{}, ...getFixture("VehicleVerificationStatus").props },
  argTypes: {
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-vehicleverificationstatus",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VehicleVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleVerificationStatus",
      fields: [{ name: "verified", expression: "false" }],
      explicit: [],
      defaults: {},
      imports: 'import { VehicleVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VehicleVerificationStatus verified={false} />",
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="VehicleVerificationStatus" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleVerificationStatus",
      fields: [{ name: "verified", expression: "false" }],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { VehicleVerificationStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VehicleVerificationStatus verified />",
    },
  },
};
