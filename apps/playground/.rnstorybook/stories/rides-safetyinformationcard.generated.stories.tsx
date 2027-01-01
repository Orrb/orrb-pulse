import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/SafetyInformationCard",
  id: "rides-safetyinformationcard",
  component: getFixture("SafetyInformationCard").component,
  args: { ...{}, ...getFixture("SafetyInformationCard").props },
  argTypes: {
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-safetyinformationcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="SafetyInformationCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SafetyInformationCard",
      fields: [{ name: "message", expression: '"Your ride is ready"' }],
      explicit: [],
      defaults: {},
      imports: 'import { SafetyInformationCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SafetyInformationCard message="Your ride is ready" />',
    },
  },
};
