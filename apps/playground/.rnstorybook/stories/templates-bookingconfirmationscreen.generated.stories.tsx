import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/BookingConfirmationScreen",
  id: "templates-bookingconfirmationscreen",
  component: getFixture("BookingConfirmationScreen").component,
  args: { ...{}, ...getFixture("BookingConfirmationScreen").props },
  argTypes: {
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    onDone: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-bookingconfirmationscreen",
    docs: {
      description: {
        component: "Booking Confirmation Screen using the supplied ride.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="BookingConfirmationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "BookingConfirmationScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}',
        },
        { name: "onDone", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { BookingConfirmationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<BookingConfirmationScreen\n  ride={{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}}\n  onDone={() => undefined}\n/>',
    },
  },
};
