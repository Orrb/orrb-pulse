import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideOfferCard",
  id: "rides-rideoffercard",
  component: getFixture("RideOfferCard").component,
  args: {
    ...{
      currencyCode: "INR",
      variant: "compact",
      defaultExpanded: false,
      seatSelectionStyle: "counter",
      showBookingControls: true,
      loading: false,
      disabled: false,
    },
    ...getFixture("RideOfferCard").props,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["compact", "active", "detailed", "expandable"],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: ["compact", "active", "detailed", "expandable"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"compact" | "detailed" | "active" | "expandable" | undefined',
        },
        defaultValue: { summary: '"compact"' },
      },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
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
    requestLabel: {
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
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultExpanded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    bookingPolicy: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    seatSelectionStyle: {
      control: "select",
      options: ["counter", "segmented"],
      description: "",
      type: { name: "enum", value: ["counter", "segmented"], required: false },
      table: {
        type: { summary: '"counter" | "segmented" | undefined' },
        defaultValue: { summary: '"counter"' },
      },
    },
    showBookingControls: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    expanded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    favorite: {
      control: "boolean",
      description:
        "Parent owns the saved state and rolls it back if the save fails.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onView: {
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
    onExpandedChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((expanded: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((expanded: boolean) => void) | undefined" },
      },
    },
    onFavoriteChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((favorite: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((favorite: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-rideoffercard",
    docs: {
      description: {
        component:
          "Shared mobile ride card in compact, expandable, detailed and active modes.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: [],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Variant: Compact",
  args: { variant: "compact" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="compact"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Active",
  args: { variant: "active" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="active"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Detailed",
  args: { variant: "detailed" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="detailed"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Expandable",
  args: { variant: "expandable" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="expandable"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["loading"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  loading\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["disabled"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  disabled\n/>',
    },
  },
};
export const Example7: Story = {
  name: "Expanded on",
  args: { expanded: true },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["expanded"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  expanded\n/>',
    },
  },
};
export const Example8: Story = {
  name: "Segmented seats",
  args: { variant: "detailed", seatSelectionStyle: "segmented" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant", "seatSelectionStyle"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="detailed"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  seatSelectionStyle="segmented"\n/>',
    },
  },
};
export const Example9: Story = {
  name: "Booking progress",
  args: { variant: "detailed", loading: true },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["variant", "loading"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="detailed"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  loading\n/>',
    },
  },
};
export const Example10: Story = {
  name: "Hindi",
  args: { locale: "hi-IN", variant: "detailed" },
  render: (args) => <InteractiveExample name="RideOfferCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideOfferCard",
      fields: [
        {
          name: "ride",
          expression:
            '{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}',
        },
        { name: "variant", expression: '"compact"' },
        { name: "onBookSeats", expression: "()=>undefined" },
        {
          name: "bookingPolicy",
          expression: '"Demo cancellation policy: review before confirming."',
        },
      ],
      explicit: ["locale", "variant"],
      defaults: {
        currencyCode: '"INR"',
        variant: '"compact"',
        defaultExpanded: "false",
        seatSelectionStyle: '"counter"',
        showBookingControls: "true",
        loading: "false",
        disabled: "false",
      },
      imports: 'import { RideOfferCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideOfferCard\n  ride={{...{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94},origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."}}\n  variant="detailed"\n  onBookSeats={() => undefined}\n  bookingPolicy="Demo cancellation policy: review before confirming."\n  locale="hi-IN"\n/>',
    },
  },
};
