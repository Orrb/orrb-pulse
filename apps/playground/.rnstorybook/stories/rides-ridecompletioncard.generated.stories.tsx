import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideCompletionCard",
  id: "rides-ridecompletioncard",
  component: getFixture("RideCompletionCard").component,
  args: { ...{}, ...getFixture("RideCompletionCard").props },
  argTypes: {
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    onRate: {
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
    pulseDocId: "rides-ridecompletioncard",
    docs: {
      description: {
        component: "Ride Completion Card using the supplied ride.",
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
    <InteractiveExample name="RideCompletionCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideCompletionCard",
      fields: [
        {
          name: "ride",
          expression:
            '{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideCompletionCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideCompletionCard\n  ride={{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}}\n/>',
    },
  },
};
