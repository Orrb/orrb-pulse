import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideSummaryCard",
  id: "rides-ridesummarycard",
  component: getFixture("RideSummaryCard").component,
  args: {
    ...{ currencyCode: "INR", variant: "detailed" },
    ...getFixture("RideSummaryCard").props,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["compact", "detailed", "active"],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: ["compact", "detailed", "active"],
        required: false,
      },
      table: {
        type: { summary: '"compact" | "detailed" | "active" | undefined' },
        defaultValue: { summary: '"detailed"' },
      },
    },
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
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
    pulseDocId: "rides-ridesummarycard",
    docs: { description: { component: "Read-only consistent ride summary." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideSummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSummaryCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
      ],
      explicit: [],
      defaults: { currencyCode: '"INR"', variant: '"detailed"' },
      imports: 'import { RideSummaryCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSummaryCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Variant: Compact",
  args: { variant: "compact" },
  render: (args) => <InteractiveExample name="RideSummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSummaryCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
      ],
      explicit: ["variant"],
      defaults: { currencyCode: '"INR"', variant: '"detailed"' },
      imports: 'import { RideSummaryCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSummaryCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  variant="compact"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Detailed",
  args: { variant: "detailed" },
  render: (args) => <InteractiveExample name="RideSummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSummaryCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
      ],
      explicit: ["variant"],
      defaults: { currencyCode: '"INR"', variant: '"detailed"' },
      imports: 'import { RideSummaryCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSummaryCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  variant="detailed"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Active",
  args: { variant: "active" },
  render: (args) => <InteractiveExample name="RideSummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSummaryCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
      ],
      explicit: ["variant"],
      defaults: { currencyCode: '"INR"', variant: '"detailed"' },
      imports: 'import { RideSummaryCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSummaryCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  variant="active"\n/>',
    },
  },
};
