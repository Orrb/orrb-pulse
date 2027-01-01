import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/VehicleInsuranceCard",
  id: "rides-vehicleinsurancecard",
  component: getFixture("VehicleInsuranceCard").component,
  args: { ...{}, ...getFixture("VehicleInsuranceCard").props },
  argTypes: {
    provider: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    expires: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onEdit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-vehicleinsurancecard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VehicleInsuranceCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleInsuranceCard",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { VehicleInsuranceCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VehicleInsuranceCard />",
    },
  },
};
