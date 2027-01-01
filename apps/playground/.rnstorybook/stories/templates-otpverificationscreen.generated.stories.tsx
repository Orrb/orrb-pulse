import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/OTPVerificationScreen",
  id: "templates-otpverificationscreen",
  component: getFixture("OTPVerificationScreen").component,
  args: { ...{}, ...getFixture("OTPVerificationScreen").props },
  argTypes: {
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    phone: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    code: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onVerify: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onResend: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-otpverificationscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="OTPVerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OTPVerificationScreen",
      fields: [
        { name: "phone", expression: '"+919876543210"' },
        { name: "code", expression: '"Example code"' },
        { name: "onChange", expression: "() => undefined" },
        { name: "onVerify", expression: "() => undefined" },
        { name: "onResend", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { OTPVerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OTPVerificationScreen\n  phone="+919876543210"\n  code="Example code"\n  onChange={() => undefined}\n  onVerify={() => undefined}\n  onResend={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => (
    <InteractiveExample name="OTPVerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "OTPVerificationScreen",
      fields: [
        { name: "phone", expression: '"+919876543210"' },
        { name: "code", expression: '"Example code"' },
        { name: "onChange", expression: "() => undefined" },
        { name: "onVerify", expression: "() => undefined" },
        { name: "onResend", expression: "() => undefined" },
      ],
      explicit: ["loading"],
      defaults: {},
      imports: 'import { OTPVerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OTPVerificationScreen\n  phone="+919876543210"\n  code="Example code"\n  onChange={() => undefined}\n  onVerify={() => undefined}\n  onResend={() => undefined}\n  loading\n/>',
    },
  },
};
