import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/RideCostBreakdown",
  id: "rides-ridecostbreakdown",
  component: getFixture("RideCostBreakdown").component,
  args: { ...{}, ...getFixture("RideCostBreakdown").props },
  argTypes: {
    lines: {
      control: false,
      description: "",
      type: { name: "other", value: "FareLine[]", required: true },
      table: { type: { summary: "FareLine[]" } },
    },
    total: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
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
    totalLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    showMismatch: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridecostbreakdown",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideCostBreakdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideCostBreakdown",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideCostBreakdown } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideCostBreakdown lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]} total={85} />',
    },
  },
};
