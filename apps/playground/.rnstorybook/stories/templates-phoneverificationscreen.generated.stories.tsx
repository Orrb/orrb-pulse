import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/PhoneVerificationScreen",
  id: "templates-phoneverificationscreen",
  component: getFixture("PhoneVerificationScreen").component,
  args: { ...{}, ...getFixture("PhoneVerificationScreen").props },
  argTypes: {
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    error: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    phone: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onPhoneChange: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onContinue: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-phoneverificationscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PhoneVerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PhoneVerificationScreen",
      fields: [
        { name: "phone", expression: '"+919876543210"' },
        { name: "onPhoneChange", expression: "() => undefined" },
        { name: "onContinue", expression: "() => undefined" },
        { name: "error", expression: '"Example error"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PhoneVerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PhoneVerificationScreen\n  phone="+919876543210"\n  onPhoneChange={() => undefined}\n  onContinue={() => undefined}\n  error="Example error"\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => (
    <InteractiveExample name="PhoneVerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PhoneVerificationScreen",
      fields: [
        { name: "phone", expression: '"+919876543210"' },
        { name: "onPhoneChange", expression: "() => undefined" },
        { name: "onContinue", expression: "() => undefined" },
        { name: "error", expression: '"Example error"' },
      ],
      explicit: ["error"],
      defaults: {},
      imports: 'import { PhoneVerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PhoneVerificationScreen\n  phone="+919876543210"\n  onPhoneChange={() => undefined}\n  onContinue={() => undefined}\n  error="Choose a valid pickup point"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => (
    <InteractiveExample name="PhoneVerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PhoneVerificationScreen",
      fields: [
        { name: "phone", expression: '"+919876543210"' },
        { name: "onPhoneChange", expression: "() => undefined" },
        { name: "onContinue", expression: "() => undefined" },
        { name: "error", expression: '"Example error"' },
      ],
      explicit: ["loading"],
      defaults: {},
      imports: 'import { PhoneVerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PhoneVerificationScreen\n  phone="+919876543210"\n  onPhoneChange={() => undefined}\n  onContinue={() => undefined}\n  error="Example error"\n  loading\n/>',
    },
  },
};
