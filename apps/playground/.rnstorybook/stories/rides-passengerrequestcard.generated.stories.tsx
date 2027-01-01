import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/PassengerRequestCard",
  id: "rides-passengerrequestcard",
  component: getFixture("PassengerRequestCard").component,
  args: { ...{}, ...getFixture("PassengerRequestCard").props },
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
    onMessage: {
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
    pulseDocId: "rides-passengerrequestcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PassengerRequestCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerRequestCard",
      fields: [
        { name: "name", expression: '"Ananya"' },
        { name: "origin", expression: '"Adyar"' },
        { name: "destination", expression: '"Porur"' },
        { name: "departure", expression: '"Tomorrow"' },
        { name: "seats", expression: "1" },
        { name: "onAccept", expression: "()=>undefined" },
        { name: "onDecline", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PassengerRequestCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerRequestCard\n  name="Ananya"\n  origin="Adyar"\n  destination="Porur"\n  departure="Tomorrow"\n  seats={1}\n  onAccept={() => undefined}\n  onDecline={() => undefined}\n/>',
    },
  },
};
