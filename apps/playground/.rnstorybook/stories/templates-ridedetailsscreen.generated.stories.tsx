import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RideDetailsScreen",
  id: "templates-ridedetailsscreen",
  component: getFixture("RideDetailsScreen").component,
  args: { ...{ loading: false }, ...getFixture("RideDetailsScreen").props },
  argTypes: {
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    bookingPolicy: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
      table: { type: { summary: "string | undefined" } },
    },
    onRequest: {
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
    onBookSeats: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((seats: number, total: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary: "((seats: number, total: number) => void) | undefined",
        },
      },
    },
    onPolicyPress: {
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
    onInspectVerification: {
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
    pulseDocId: "templates-ridedetailsscreen",
    docs: {
      description: {
        component:
          "Mobile ride details and booking screen using shared ride compositions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideDetailsScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideDetailsScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}',
        },
        { name: "onBookSeats", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { loading: "false" },
      imports: 'import { RideDetailsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDetailsScreen\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}}\n  onBookSeats={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="RideDetailsScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideDetailsScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}',
        },
        { name: "onBookSeats", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: { loading: "false" },
      imports: 'import { RideDetailsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDetailsScreen\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}}\n  onBookSeats={() => undefined}\n  loading\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Hindi",
  args: { locale: "hi-IN" },
  render: (args) => <InteractiveExample name="RideDetailsScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideDetailsScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}',
        },
        { name: "onBookSeats", expression: "()=>undefined" },
      ],
      explicit: ["locale"],
      defaults: { loading: "false" },
      imports: 'import { RideDetailsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDetailsScreen\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},baseContribution:75,feePerSeat:10}}\n  onBookSeats={() => undefined}\n  locale="hi-IN"\n/>',
    },
  },
};
