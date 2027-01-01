import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RideHistoryScreen",
  id: "templates-ridehistoryscreen",
  component: getFixture("RideHistoryScreen").component,
  args: { ...{}, ...getFixture("RideHistoryScreen").props },
  argTypes: {
    rides: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride[]", required: true },
      table: { type: { summary: "Ride[]" } },
    },
    onRate: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((r: Ride) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((r: Ride) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-ridehistoryscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideHistoryScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideHistoryScreen",
      fields: [
        {
          name: "rides",
          expression:
            '[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideHistoryScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideHistoryScreen\n  rides={[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]}\n/>',
    },
  },
};
