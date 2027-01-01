import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/SeatAvailabilityIndicator",
  id: "rides-seatavailabilityindicator",
  component: getFixture("SeatAvailabilityIndicator").component,
  args: {
    ...{ variant: "inline", lowAvailabilityThreshold: 0 },
    ...getFixture("SeatAvailabilityIndicator").props,
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["inline", "badge"],
      description: "Visual or functional variant.",
      type: { name: "enum", value: ["inline", "badge"], required: false },
      table: {
        type: { summary: '"inline" | "badge" | undefined' },
        defaultValue: { summary: '"inline"' },
      },
    },
    seats: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    bookedSeats: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    capacity: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    lowAvailabilityThreshold: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-seatavailabilityindicator",
    docs: {
      description: {
        component: "Availability status with optional booked and total counts.",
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
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: [],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={2} />",
    },
  },
};
export const Example1: Story = {
  name: "Variant: Inline",
  args: { variant: "inline" },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["variant"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SeatAvailabilityIndicator seats={2} variant="inline" />',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Badge",
  args: { variant: "badge" },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["variant"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SeatAvailabilityIndicator seats={2} variant="badge" />',
    },
  },
};
export const Example3: Story = {
  name: "Full",
  args: { seats: 0 },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["seats"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={0} />",
    },
  },
};
export const Example4: Story = {
  name: "One seat",
  args: { seats: 1 },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["seats"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={1} />",
    },
  },
};
export const Example5: Story = {
  name: "Low availability",
  args: { seats: 1, lowAvailabilityThreshold: 1 },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["seats", "lowAvailabilityThreshold"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={1} lowAvailabilityThreshold={1} />",
    },
  },
};
export const Example6: Story = {
  name: "Booked seats",
  args: { seats: 2, bookedSeats: 1, capacity: 3 },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["seats", "bookedSeats", "capacity"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={2} bookedSeats={1} capacity={3} />",
    },
  },
};
export const Example7: Story = {
  name: "Unknown",
  args: { seats: -1 },
  render: (args) => (
    <InteractiveExample name="SeatAvailabilityIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SeatAvailabilityIndicator",
      fields: [{ name: "seats", expression: "2" }],
      explicit: ["seats"],
      defaults: { variant: '"inline"', lowAvailabilityThreshold: "0" },
      imports: 'import { SeatAvailabilityIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<SeatAvailabilityIndicator seats={-1} />",
    },
  },
};
