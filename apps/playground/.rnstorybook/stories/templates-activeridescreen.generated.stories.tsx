import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/ActiveRideScreen",
  id: "templates-activeridescreen",
  component: getFixture("ActiveRideScreen").component,
  args: { ...{ showPickupPin: true }, ...getFixture("ActiveRideScreen").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    ride: {
      control: false,
      description: "",
      type: { name: "other", value: "Ride", required: true },
      table: { type: { summary: "Ride" } },
    },
    steps: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; title: string; detail?: string; time?: string; complete?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; title: string; detail?: string; time?: string; complete?: boolean; }[]",
        },
      },
    },
    pin: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onEmergency: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    showPickupPin: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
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
      table: { type: { summary: "string | undefined" } },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-activeridescreen",
    docs: {
      description: {
        component: "Active ride route, timeline and optional pickup PIN.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ActiveRideScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActiveRideScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        {
          name: "steps",
          expression:
            '[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]',
        },
        { name: "pin", expression: '"1234"' },
        { name: "onEmergency", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { showPickupPin: "true" },
      imports: 'import { ActiveRideScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ActiveRideScreen\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  steps={[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]}\n  pin="1234"\n  onEmergency={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "PIN concealed",
  args: { showPickupPin: false },
  render: (args) => <InteractiveExample name="ActiveRideScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActiveRideScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        {
          name: "steps",
          expression:
            '[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]',
        },
        { name: "pin", expression: '"1234"' },
        { name: "onEmergency", expression: "()=>undefined" },
      ],
      explicit: ["showPickupPin"],
      defaults: { showPickupPin: "true" },
      imports: 'import { ActiveRideScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ActiveRideScreen\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  steps={[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]}\n  pin="1234"\n  onEmergency={() => undefined}\n  showPickupPin={false}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Hindi",
  args: { locale: "hi-IN" },
  render: (args) => <InteractiveExample name="ActiveRideScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActiveRideScreen",
      fields: [
        {
          name: "ride",
          expression:
            '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}',
        },
        {
          name: "steps",
          expression:
            '[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]',
        },
        { name: "pin", expression: '"1234"' },
        { name: "onEmergency", expression: "()=>undefined" },
      ],
      explicit: ["locale"],
      defaults: { showPickupPin: "true" },
      imports: 'import { ActiveRideScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ActiveRideScreen\n  ride={{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}}\n  steps={[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}]}\n  pin="1234"\n  onEmergency={() => undefined}\n  locale="hi-IN"\n/>',
    },
  },
};
