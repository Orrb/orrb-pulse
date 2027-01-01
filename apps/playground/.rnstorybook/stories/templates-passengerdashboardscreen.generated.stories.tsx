import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/PassengerDashboardScreen",
  id: "templates-passengerdashboardscreen",
  component: getFixture("PassengerDashboardScreen").component,
  args: { ...{}, ...getFixture("PassengerDashboardScreen").props },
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
    onSearch: {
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
    pulseDocId: "templates-passengerdashboardscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PassengerDashboardScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerDashboardScreen",
      fields: [
        {
          name: "rides",
          expression:
            '[{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}]',
        },
        { name: "onView", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PassengerDashboardScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerDashboardScreen\n  rides={[{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}]}\n  onView={() => undefined}\n/>',
    },
  },
};
