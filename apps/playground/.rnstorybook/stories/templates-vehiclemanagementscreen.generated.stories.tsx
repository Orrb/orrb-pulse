import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/VehicleManagementScreen",
  id: "templates-vehiclemanagementscreen",
  component: getFixture("VehicleManagementScreen").component,
  args: { ...{}, ...getFixture("VehicleManagementScreen").props },
  argTypes: {
    vehicles: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; name: string; registration: string; seats: number; verified?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; name: string; registration: string; seats: number; verified?: boolean; }[]",
        },
      },
    },
    onAdd: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onEdit: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-vehiclemanagementscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VehicleManagementScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleManagementScreen",
      fields: [
        {
          name: "vehicles",
          expression:
            '[{"id":"example-1","name":"Ananya Rao","registration":"Example registration","seats":3}]',
        },
        { name: "onAdd", expression: "() => undefined" },
        { name: "onEdit", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VehicleManagementScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VehicleManagementScreen\n  vehicles={[{"id":"example-1","name":"Ananya Rao","registration":"Example registration","seats":3}]}\n  onAdd={() => undefined}\n  onEdit={() => undefined}\n/>',
    },
  },
};
