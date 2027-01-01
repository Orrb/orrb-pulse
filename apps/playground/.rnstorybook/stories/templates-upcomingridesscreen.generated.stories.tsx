import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/UpcomingRidesScreen",
  id: "templates-upcomingridesscreen",
  component: getFixture("UpcomingRidesScreen").component,
  args: { ...{}, ...getFixture("UpcomingRidesScreen").props },
  argTypes: {
    rides: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride[]", required: true },
      table: { type: { summary: "Ride[]" } },
    },
    onView: {
      control: false,
      description: "",
      type: { name: "other", value: "(r: Ride) => void", required: true },
      table: { category: "Events", type: { summary: "(r: Ride) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-upcomingridesscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="UpcomingRidesScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "UpcomingRidesScreen",
      fields: [
        {
          name: "rides",
          expression:
            '[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]',
        },
        { name: "onView", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { UpcomingRidesScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<UpcomingRidesScreen\n  rides={[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]}\n  onView={() => undefined}\n/>',
    },
  },
};
