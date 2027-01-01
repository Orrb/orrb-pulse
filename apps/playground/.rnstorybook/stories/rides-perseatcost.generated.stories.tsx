import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/PerSeatCost",
  id: "rides-perseatcost",
  component: getFixture("PerSeatCost").component,
  args: { ...{}, ...getFixture("PerSeatCost").props },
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
    pulseDocId: "rides-perseatcost",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PerSeatCost" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PerSeatCost",
      fields: [{ name: "amount", expression: "85" }],
      explicit: [],
      defaults: {},
      imports: 'import { PerSeatCost } from "@orrb/pulse-rides";',
      setup: "",
      code: "<PerSeatCost amount={85} />",
    },
  },
};
