import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/PassengerRatingCard",
  id: "rides-passengerratingcard",
  component: getFixture("PassengerRatingCard").component,
  args: { ...{}, ...getFixture("PassengerRatingCard").props },
  argTypes: {
    rating: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-passengerratingcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PassengerRatingCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerRatingCard",
      fields: [
        { name: "rating", expression: "4.5" },
        { name: "count", expression: "3" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PassengerRatingCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<PassengerRatingCard rating={4.5} count={3} />",
    },
  },
};
