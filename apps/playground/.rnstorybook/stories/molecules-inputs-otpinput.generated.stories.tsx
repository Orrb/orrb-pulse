import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/OTPInput",
  id: "molecules-inputs-otpinput",
  component: getFixture("OTPInput").component,
  args: {
    ...{ length: 6, label: "Verification code", secure: false, autoFill: true },
    ...getFixture("OTPInput").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Verification code"' },
      },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    length: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "6" },
      },
    },
    secure: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    autoFill: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-otpinput",
    docs: {
      description: { component: "Accepts a short one-time verification code." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="OTPInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "OTPInput",
      fields: [
        { name: "label", expression: '"Verification code"' },
        { name: "value", expression: '"482"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        length: "6",
        label: '"Verification code"',
        secure: "false",
        autoFill: "true",
      },
      imports: 'import { OTPInput } from "@orrb/pulse";',
      setup: "",
      code: '<OTPInput value="482" onChange={() => undefined} />',
    },
  },
};
