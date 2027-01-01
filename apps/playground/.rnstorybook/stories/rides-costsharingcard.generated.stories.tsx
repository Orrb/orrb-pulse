import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/CostSharingCard",
  id: "rides-costsharingcard",
  component: getFixture("CostSharingCard").component,
  args: { ...{}, ...getFixture("CostSharingCard").props },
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
    pulseDocId: "rides-costsharingcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CostSharingCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CostSharingCard",
      fields: [
        { name: "amount", expression: "85" },
        { name: "seats", expression: "3" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CostSharingCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<CostSharingCard amount={85} seats={3} />",
    },
  },
};
