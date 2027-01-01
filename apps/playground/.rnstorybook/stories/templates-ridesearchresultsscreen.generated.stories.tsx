import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RideSearchResultsScreen",
  id: "templates-ridesearchresultsscreen",
  component: getFixture("RideSearchResultsScreen").component,
  args: { ...{}, ...getFixture("RideSearchResultsScreen").props },
  argTypes: {
    rides: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride[]", required: true },
      table: { type: { summary: "Ride[]" } },
    },
    onRide: {
      control: false,
      description: "",
      type: { name: "other", value: "(r: Ride) => void", required: true },
      table: { category: "Events", type: { summary: "(r: Ride) => void" } },
    },
    onBack: {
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
    pulseDocId: "templates-ridesearchresultsscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideSearchResultsScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideSearchResultsScreen",
      fields: [
        {
          name: "rides",
          expression:
            '[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]',
        },
        { name: "onRide", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideSearchResultsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSearchResultsScreen\n  rides={[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]}\n  onRide={() => undefined}\n/>',
    },
  },
};
