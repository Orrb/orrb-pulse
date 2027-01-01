import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/RideSafetyStatus",
  id: "rides-ridesafetystatus",
  component: getFixture("RideSafetyStatus").component,
  args: { ...{}, ...getFixture("RideSafetyStatus").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridesafetystatus",
    docs: {
      description: {
        component: "Communicates ride safety status from supplied information.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideSafetyStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSafetyStatus",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "verified", expression: "false" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideSafetyStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSafetyStatus label="Book ride" verified={false} />',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => <InteractiveExample name="RideSafetyStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSafetyStatus",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "verified", expression: "false" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { RideSafetyStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSafetyStatus label="Book ride" verified />',
    },
  },
};
