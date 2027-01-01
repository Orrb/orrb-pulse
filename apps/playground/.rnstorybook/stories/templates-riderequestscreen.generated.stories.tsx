import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RideRequestScreen",
  id: "templates-riderequestscreen",
  component: getFixture("RideRequestScreen").component,
  args: { ...{}, ...getFixture("RideRequestScreen").props },
  argTypes: {
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    seats: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onSeatsChange: {
      control: false,
      description: "",
      type: { name: "other", value: "(n: number) => void", required: true },
      table: { category: "Events", type: { summary: "(n: number) => void" } },
    },
    onRequest: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-riderequestscreen",
    docs: {
      description: {
        component: "Ride Request Screen using the supplied ride.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideRequestScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideRequestScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}',
        },
        { name: "seats", expression: "3" },
        { name: "onSeatsChange", expression: "() => undefined" },
        { name: "onRequest", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideRequestScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideRequestScreen\n  ride={{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}}\n  seats={3}\n  onSeatsChange={() => undefined}\n  onRequest={() => undefined}\n/>',
    },
  },
};
