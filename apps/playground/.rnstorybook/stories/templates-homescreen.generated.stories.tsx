import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/HomeScreen",
  id: "templates-homescreen",
  component: getFixture("HomeScreen").component,
  args: { ...{}, ...getFixture("HomeScreen").props },
  argTypes: {
    mode: {
      control: "select",
      options: ["driver", "passenger"],
      description: "",
      type: { name: "enum", value: ["driver", "passenger"], required: true },
      table: { type: { summary: '"driver" | "passenger"' } },
    },
    onModeChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: '(v: "driver" | "passenger") => void',
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: '(v: "driver" | "passenger") => void' },
      },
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
    onOriginChange: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onDestinationChange: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onSearch: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    rides: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride[]", required: true },
      table: { type: { summary: "Ride[]" } },
    },
    onRide: {
      control: false,
      description: "",
      type: { name: "other", value: "(ride: Ride) => void", required: true },
      table: { category: "Events", type: { summary: "(ride: Ride) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-homescreen",
    docs: {
      description: {
        component:
          "Compatibility name for RideDiscoveryScreen. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="HomeScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "HomeScreen",
      fields: [
        { name: "mode", expression: '"driver"' },
        { name: "onModeChange", expression: "() => undefined" },
        { name: "origin", expression: '"Adyar"' },
        { name: "destination", expression: '"Porur"' },
        { name: "onOriginChange", expression: "() => undefined" },
        { name: "onDestinationChange", expression: "() => undefined" },
        { name: "onSearch", expression: "() => undefined" },
        {
          name: "rides",
          expression:
            '[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]',
        },
        { name: "onRide", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { HomeScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<HomeScreen\n  mode="driver"\n  onModeChange={() => undefined}\n  origin="Adyar"\n  destination="Porur"\n  onOriginChange={() => undefined}\n  onDestinationChange={() => undefined}\n  onSearch={() => undefined}\n  rides={[{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"}}]}\n  onRide={() => undefined}\n/>',
    },
  },
};
