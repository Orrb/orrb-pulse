import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideRequestCard",
  id: "rides-riderequestcard",
  component: getFixture("RideRequestCard").component,
  args: { ...{}, ...getFixture("RideRequestCard").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    origin: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    destination: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    departure: {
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
    onAccept: {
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
    onDecline: {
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
    pulseDocId: "rides-riderequestcard",
    docs: {
      description: {
        component:
          "Displays a passenger ride request and available response actions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideRequestCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideRequestCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "origin", expression: '"Adyar"' },
        { name: "destination", expression: '"Porur"' },
        { name: "departure", expression: '"Tomorrow · 8:15 AM"' },
        { name: "seats", expression: "3" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideRequestCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideRequestCard\n  name="Ananya Rao"\n  origin="Adyar"\n  destination="Porur"\n  departure="Tomorrow · 8:15 AM"\n  seats={3}\n/>',
    },
  },
};
