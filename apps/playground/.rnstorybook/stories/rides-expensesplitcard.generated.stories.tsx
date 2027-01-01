import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/ExpenseSplitCard",
  id: "rides-expensesplitcard",
  component: getFixture("ExpenseSplitCard").component,
  args: { ...{}, ...getFixture("ExpenseSplitCard").props },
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
    pulseDocId: "rides-expensesplitcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ExpenseSplitCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ExpenseSplitCard",
      fields: [
        { name: "amount", expression: "85" },
        { name: "seats", expression: "3" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ExpenseSplitCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ExpenseSplitCard amount={85} seats={3} />",
    },
  },
};
