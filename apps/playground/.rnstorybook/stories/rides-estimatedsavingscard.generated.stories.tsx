import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/EstimatedSavingsCard",
  id: "rides-estimatedsavingscard",
  component: getFixture("EstimatedSavingsCard").component,
  args: { ...{}, ...getFixture("EstimatedSavingsCard").props },
  argTypes: {
    amount: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-estimatedsavingscard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="EstimatedSavingsCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EstimatedSavingsCard",
      fields: [{ name: "amount", expression: "85" }],
      explicit: [],
      defaults: {},
      imports: 'import { EstimatedSavingsCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<EstimatedSavingsCard amount={85} />",
    },
  },
};
