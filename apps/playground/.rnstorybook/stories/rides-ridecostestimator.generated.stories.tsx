import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/RideCostEstimator",
  id: "rides-ridecostestimator",
  component: getFixture("RideCostEstimator").component,
  args: { ...{}, ...getFixture("RideCostEstimator").props },
  argTypes: {
    amount: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    seats: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridecostestimator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideCostEstimator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideCostEstimator",
      fields: [
        { name: "amount", expression: "85" },
        { name: "seats", expression: "3" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideCostEstimator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideCostEstimator amount={85} seats={3} />",
    },
  },
};
