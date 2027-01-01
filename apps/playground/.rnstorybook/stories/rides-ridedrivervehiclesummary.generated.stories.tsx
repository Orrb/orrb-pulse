import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/RideDriverVehicleSummary",
  id: "rides-ridedrivervehiclesummary",
  component: getFixture("RideDriverVehicleSummary").component,
  args: { ...{}, ...getFixture("RideDriverVehicleSummary").props },
  argTypes: {
    driver: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ name: string; rating?: number; verified?: boolean; }",
        required: true,
      },
      table: {
        type: {
          summary: "{ name: string; rating?: number; verified?: boolean; }",
        },
      },
    },
    vehicle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    completed: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    vehicleDetails: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ color?: string; airConditioning?: boolean; maskedRegistration?: string; } | undefined",
        required: false,
      },
      table: {
        type: {
          summary:
            "{ color?: string; airConditioning?: boolean; maskedRegistration?: string; } | undefined",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridedrivervehiclesummary",
    docs: {
      description: { component: "Shared driver and vehicle identity summary." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideDriverVehicleSummary" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideDriverVehicleSummary",
      fields: [
        {
          name: "driver",
          expression: '{name:"Arjun R.",rating:4.8,verified:true}',
        },
        { name: "vehicle", expression: '"Hyundai i20"' },
        {
          name: "vehicleDetails",
          expression: '{color:"White",airConditioning:true}',
        },
        { name: "completed", expression: "126" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideDriverVehicleSummary } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDriverVehicleSummary\n  driver={{name:"Arjun R.",rating:4.8,verified:true}}\n  vehicle="Hyundai i20"\n  vehicleDetails={{color:"White",airConditioning:true}}\n  completed={126}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Unverified driver",
  args: { driver: { name: "Ananya", verified: false } },
  render: (args) => (
    <InteractiveExample name="RideDriverVehicleSummary" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideDriverVehicleSummary",
      fields: [
        {
          name: "driver",
          expression: '{name:"Arjun R.",rating:4.8,verified:true}',
        },
        { name: "vehicle", expression: '"Hyundai i20"' },
        {
          name: "vehicleDetails",
          expression: '{color:"White",airConditioning:true}',
        },
        { name: "completed", expression: "126" },
      ],
      explicit: ["driver"],
      defaults: {},
      imports: 'import { RideDriverVehicleSummary } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDriverVehicleSummary\n  driver={{\n    "name": "Ananya",\n    "verified": false\n  }}\n  vehicle="Hyundai i20"\n  vehicleDetails={{color:"White",airConditioning:true}}\n  completed={126}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Long names",
  args: {
    driver: { name: "Ananya Lakshmi Rao", rating: 4.8, verified: true },
    vehicle: "Hyundai Grand i10 Nios",
  },
  render: (args) => (
    <InteractiveExample name="RideDriverVehicleSummary" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideDriverVehicleSummary",
      fields: [
        {
          name: "driver",
          expression: '{name:"Arjun R.",rating:4.8,verified:true}',
        },
        { name: "vehicle", expression: '"Hyundai i20"' },
        {
          name: "vehicleDetails",
          expression: '{color:"White",airConditioning:true}',
        },
        { name: "completed", expression: "126" },
      ],
      explicit: ["driver", "vehicle"],
      defaults: {},
      imports: 'import { RideDriverVehicleSummary } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDriverVehicleSummary\n  driver={{\n    "name": "Ananya Lakshmi Rao",\n    "rating": 4.8,\n    "verified": true\n  }}\n  vehicle="Hyundai Grand i10 Nios"\n  vehicleDetails={{color:"White",airConditioning:true}}\n  completed={126}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "No rating",
  args: { driver: { name: "Arjun R.", verified: true } },
  render: (args) => (
    <InteractiveExample name="RideDriverVehicleSummary" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideDriverVehicleSummary",
      fields: [
        {
          name: "driver",
          expression: '{name:"Arjun R.",rating:4.8,verified:true}',
        },
        { name: "vehicle", expression: '"Hyundai i20"' },
        {
          name: "vehicleDetails",
          expression: '{color:"White",airConditioning:true}',
        },
        { name: "completed", expression: "126" },
      ],
      explicit: ["driver"],
      defaults: {},
      imports: 'import { RideDriverVehicleSummary } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideDriverVehicleSummary\n  driver={{\n    "name": "Arjun R.",\n    "verified": true\n  }}\n  vehicle="Hyundai i20"\n  vehicleDetails={{color:"White",airConditioning:true}}\n  completed={126}\n/>',
    },
  },
};
