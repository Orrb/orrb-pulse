import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideEditSheet",
  id: "rides-rideeditsheet",
  component: getFixture("RideEditSheet").component,
  args: { ...{}, ...getFixture("RideEditSheet").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    onSave: {
      control: false,
      description: "",
      type: { name: "other", value: "(ride: Ride) => void", required: true },
      table: { category: "Events", type: { summary: "(ride: Ride) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-rideeditsheet",
    docs: {
      description: { component: "Ride Edit Sheet using the supplied ride." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideEditSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideEditSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        {
          name: "ride",
          expression:
            '{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}',
        },
        { name: "onSave", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideEditSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideEditSheet\n  open={false}\n  onClose={() => undefined}\n  ride={{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}}\n  onSave={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="RideEditSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideEditSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        {
          name: "ride",
          expression:
            '{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}',
        },
        { name: "onSave", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { RideEditSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideEditSheet\n  open\n  onClose={() => undefined}\n  ride={{"id":"example-1","origin":"Adyar","destination":"Porur","departure":"Tomorrow · 8:15 AM","distanceKm":18,"durationMinutes":42,"seats":3,"pricePerSeat":85,"driver":{"name":"Ananya Rao"},"status":"Confirmed"}}\n  onSave={() => undefined}\n/>',
    },
  },
};
