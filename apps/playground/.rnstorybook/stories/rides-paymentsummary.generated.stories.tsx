import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/PaymentSummary",
  id: "rides-paymentsummary",
  component: getFixture("PaymentSummary").component,
  args: { ...{}, ...getFixture("PaymentSummary").props },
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
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    method: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-paymentsummary",
    docs: {
      description: { component: "Payment Summary using the supplied status." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PaymentSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentSummary",
      fields: [
        {
          name: "lines",
          expression: '[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]',
        },
        { name: "total", expression: "85" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PaymentSummary } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentSummary lines={[{label:"Fuel",amount:70},{label:"Tolls",amount:15}]} total={85} />',
    },
  },
};
