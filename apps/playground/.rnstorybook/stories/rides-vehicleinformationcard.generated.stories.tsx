import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/VehicleInformationCard",
  id: "rides-vehicleinformationcard",
  component: getFixture("VehicleInformationCard").component,
  args: { ...{}, ...getFixture("VehicleInformationCard").props },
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
    insurance: {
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
    pulseDocId: "rides-vehicleinformationcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VehicleInformationCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleInformationCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "registration", expression: '"Example registration"' },
        { name: "seats", expression: "3" },
        { name: "verified", expression: "false" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VehicleInformationCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VehicleInformationCard\n  name="Ananya Rao"\n  registration="Example registration"\n  seats={3}\n  verified={false}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="VehicleInformationCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VehicleInformationCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "registration", expression: '"Example registration"' },
        { name: "seats", expression: "3" },
        { name: "verified", expression: "false" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { VehicleInformationCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VehicleInformationCard\n  name="Ananya Rao"\n  registration="Example registration"\n  seats={3}\n  verified\n/>',
    },
  },
};
