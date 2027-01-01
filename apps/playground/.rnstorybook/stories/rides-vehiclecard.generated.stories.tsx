import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/VehicleCard",
  id: "rides-vehiclecard",
  component: getFixture("VehicleCard").component,
  args: { ...{}, ...getFixture("VehicleCard").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    registration: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    seats: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
    pulseDocId: "rides-vehiclecard",
    docs: {
      description: {
        component:
          "Summarises vehicle information supplied by the application.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="VehicleCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VehicleCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "registration", expression: '"Example registration"' },
        { name: "seats", expression: "3" },
        { name: "verified", expression: "false" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VehicleCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VehicleCard\n  name="Ananya Rao"\n  registration="Example registration"\n  seats={3}\n  verified={false}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => <InteractiveExample name="VehicleCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VehicleCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "registration", expression: '"Example registration"' },
        { name: "seats", expression: "3" },
        { name: "verified", expression: "false" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { VehicleCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VehicleCard name="Ananya Rao" registration="Example registration" seats={3} verified />',
    },
  },
};
