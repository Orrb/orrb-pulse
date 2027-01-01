import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RideSearchEmptyState",
  id: "rides-ridesearchemptystate",
  component: getFixture("RideSearchEmptyState").component,
  args: { ...{}, ...getFixture("RideSearchEmptyState").props },
  argTypes: {
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridesearchemptystate",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideSearchEmptyState" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideSearchEmptyState",
      fields: [{ name: "onChange", expression: "() => undefined" }],
      explicit: [],
      defaults: {},
      imports: 'import { RideSearchEmptyState } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideSearchEmptyState onChange={() => undefined} />",
    },
  },
};
