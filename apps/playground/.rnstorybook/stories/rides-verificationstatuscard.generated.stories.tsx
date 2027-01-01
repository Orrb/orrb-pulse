import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/VerificationStatusCard",
  id: "rides-verificationstatuscard",
  component: getFixture("VerificationStatusCard").component,
  args: { ...{}, ...getFixture("VerificationStatusCard").props },
  argTypes: {
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-verificationstatuscard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VerificationStatusCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerificationStatusCard",
      fields: [
        { name: "verified", expression: "false" },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VerificationStatusCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VerificationStatusCard verified={false} detail="Adyar · 8:15 AM" />',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="VerificationStatusCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerificationStatusCard",
      fields: [
        { name: "verified", expression: "false" },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { VerificationStatusCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<VerificationStatusCard verified detail="Adyar · 8:15 AM" />',
    },
  },
};
