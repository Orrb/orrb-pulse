import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/VerificationScreen",
  id: "templates-verificationscreen",
  component: getFixture("VerificationScreen").component,
  args: { ...{}, ...getFixture("VerificationScreen").props },
  argTypes: {
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onStart: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-verificationscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerificationScreen",
      fields: [
        { name: "verified", expression: "false" },
        { name: "onStart", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VerificationScreen verified={false} onStart={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="VerificationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerificationScreen",
      fields: [
        { name: "verified", expression: "false" },
        { name: "onStart", expression: "() => undefined" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { VerificationScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VerificationScreen verified onStart={() => undefined} />",
    },
  },
};
