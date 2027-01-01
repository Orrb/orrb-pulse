import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/DriverPassengerModeSelector",
  id: "rides-driverpassengermodeselector",
  component: getFixture("DriverPassengerModeSelector").component,
  args: { ...{}, ...getFixture("DriverPassengerModeSelector").props },
  argTypes: {
    value: {
      control: "select",
      options: ["driver", "passenger"],
      description: "Current value supplied to the component.",
      type: { name: "enum", value: ["driver", "passenger"], required: true },
      table: { type: { summary: '"driver" | "passenger"' } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-driverpassengermodeselector",
    docs: {
      description: {
        component: "Driver Passenger Mode Selector using the supplied value.",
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
    <InteractiveExample name="DriverPassengerModeSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DriverPassengerModeSelector",
      fields: [
        { name: "value", expression: '"driver"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { DriverPassengerModeSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<DriverPassengerModeSelector value="driver" onChange={() => undefined} />',
    },
  },
};
