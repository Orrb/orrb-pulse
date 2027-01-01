import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/RideTimeFareHeader",
  id: "rides-ridetimefareheader",
  component: getFixture("RideTimeFareHeader").component,
  args: {
    ...{ active: false, currencyCode: "INR" },
    ...getFixture("RideTimeFareHeader").props,
  },
  argTypes: {
    departure: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    pricePerSeat: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    arrival: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    minutes: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    km: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    recurring: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    active: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    currencyCode: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"INR"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridetimefareheader",
    docs: {
      description: {
        component:
          "Time and contribution summary with tabular fare and duration.",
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
    <InteractiveExample name="RideTimeFareHeader" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideTimeFareHeader",
      fields: [
        { name: "departure", expression: '"6:30 PM"' },
        { name: "arrival", expression: '"7:05 PM"' },
        { name: "minutes", expression: "35" },
        { name: "km", expression: "8.4" },
        { name: "pricePerSeat", expression: "120" },
      ],
      explicit: [],
      defaults: { active: "false", currencyCode: '"INR"' },
      imports: 'import { RideTimeFareHeader } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideTimeFareHeader\n  departure="6:30 PM"\n  arrival="7:05 PM"\n  minutes={35}\n  km={8.4}\n  pricePerSeat={120}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Active trip",
  args: { active: true },
  render: (args) => (
    <InteractiveExample name="RideTimeFareHeader" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideTimeFareHeader",
      fields: [
        { name: "departure", expression: '"6:30 PM"' },
        { name: "arrival", expression: '"7:05 PM"' },
        { name: "minutes", expression: "35" },
        { name: "km", expression: "8.4" },
        { name: "pricePerSeat", expression: "120" },
      ],
      explicit: ["active"],
      defaults: { active: "false", currencyCode: '"INR"' },
      imports: 'import { RideTimeFareHeader } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideTimeFareHeader\n  departure="6:30 PM"\n  arrival="7:05 PM"\n  minutes={35}\n  km={8.4}\n  pricePerSeat={120}\n  active\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Unknown fare",
  args: { pricePerSeat: -1 },
  render: (args) => (
    <InteractiveExample name="RideTimeFareHeader" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideTimeFareHeader",
      fields: [
        { name: "departure", expression: '"6:30 PM"' },
        { name: "arrival", expression: '"7:05 PM"' },
        { name: "minutes", expression: "35" },
        { name: "km", expression: "8.4" },
        { name: "pricePerSeat", expression: "120" },
      ],
      explicit: ["pricePerSeat"],
      defaults: { active: "false", currencyCode: '"INR"' },
      imports: 'import { RideTimeFareHeader } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideTimeFareHeader\n  departure="6:30 PM"\n  arrival="7:05 PM"\n  minutes={35}\n  km={8.4}\n  pricePerSeat={-1}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Scheduled ride",
  args: { recurring: "Weekday commute" },
  render: (args) => (
    <InteractiveExample name="RideTimeFareHeader" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideTimeFareHeader",
      fields: [
        { name: "departure", expression: '"6:30 PM"' },
        { name: "arrival", expression: '"7:05 PM"' },
        { name: "minutes", expression: "35" },
        { name: "km", expression: "8.4" },
        { name: "pricePerSeat", expression: "120" },
      ],
      explicit: ["recurring"],
      defaults: { active: "false", currencyCode: '"INR"' },
      imports: 'import { RideTimeFareHeader } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideTimeFareHeader\n  departure="6:30 PM"\n  arrival="7:05 PM"\n  minutes={35}\n  km={8.4}\n  pricePerSeat={120}\n  recurring="Weekday commute"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Hindi labels",
  args: { locale: "hi-IN", departure: "शाम 6:30", arrival: "शाम 7:05" },
  render: (args) => (
    <InteractiveExample name="RideTimeFareHeader" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideTimeFareHeader",
      fields: [
        { name: "departure", expression: '"6:30 PM"' },
        { name: "arrival", expression: '"7:05 PM"' },
        { name: "minutes", expression: "35" },
        { name: "km", expression: "8.4" },
        { name: "pricePerSeat", expression: "120" },
      ],
      explicit: ["locale", "departure", "arrival"],
      defaults: { active: "false", currencyCode: '"INR"' },
      imports: 'import { RideTimeFareHeader } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideTimeFareHeader\n  departure="शाम 6:30"\n  arrival="शाम 7:05"\n  minutes={35}\n  km={8.4}\n  pricePerSeat={120}\n  locale="hi-IN"\n/>',
    },
  },
};
