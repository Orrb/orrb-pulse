import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/PaymentStatus",
  id: "rides-paymentstatus",
  component: getFixture("PaymentStatus").component,
  args: { ...{ tone: "neutral" }, ...getFixture("PaymentStatus").props },
  argTypes: {
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: {
        type: { summary: "Tone | undefined" },
        defaultValue: { summary: '"neutral"' },
      },
    },
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-paymentstatus",
    docs: {
      description: { component: "Payment Status using the supplied status." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="info" />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="PaymentStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PaymentStatus",
      fields: [
        { name: "status", expression: '"Confirmed"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { tone: '"neutral"' },
      imports: 'import { PaymentStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PaymentStatus status="Confirmed" tone="error" />',
    },
  },
};
