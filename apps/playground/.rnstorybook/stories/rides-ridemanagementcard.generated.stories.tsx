import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideManagementCard",
  id: "rides-ridemanagementcard",
  component: getFixture("RideManagementCard").component,
  args: { ...{}, ...getFixture("RideManagementCard").props },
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
      },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
      table: { type: { summary: "string | undefined" } },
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
      table: { type: { summary: "boolean | undefined" } },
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
      table: { type: { summary: '"counter" | "segmented" | undefined' } },
    },
    showBookingControls: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
    onEdit: {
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
    onCancel: {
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
    pulseDocId: "rides-ridemanagementcard",
    docs: {
      description: {
        component: "Ride Management Card using the supplied ride.",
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
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Variant: Compact",
  args: { variant: "compact" },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  variant="compact"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Active",
  args: { variant: "active" },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  variant="active"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Detailed",
  args: { variant: "detailed" },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  variant="detailed"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Expandable",
  args: { variant: "expandable" },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  variant="expandable"\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  loading\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  disabled\n/>',
    },
  },
};
export const Example7: Story = {
  name: "Expanded on",
  args: { expanded: true },
  render: (args) => (
    <InteractiveExample name="RideManagementCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideManagementCard",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        { name: "onView", expression: "()=>undefined" },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["expanded"],
      defaults: {},
      imports: 'import { RideManagementCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideManagementCard\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  onView={() => undefined}\n  onRequest={() => undefined}\n  expanded\n/>',
    },
  },
};
