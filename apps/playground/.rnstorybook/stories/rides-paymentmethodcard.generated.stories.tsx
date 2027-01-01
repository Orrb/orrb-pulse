import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/PaymentMethodCard",
  id: "rides-paymentmethodcard",
  component: getFixture("PaymentMethodCard").component,
  args: { ...{}, ...getFixture("PaymentMethodCard").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onSelect: {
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
    pulseDocId: "rides-paymentmethodcard",
    docs: {
      description: {
        component: "Payment Method Card using the supplied label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PaymentMethodCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentMethodCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PaymentMethodCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentMethodCard label="Book ride" detail="Adyar · 8:15 AM" />',
    },
  },
};
