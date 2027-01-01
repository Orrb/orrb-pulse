import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/PickupPointCard",
  id: "rides-pickuppointcard",
  component: getFixture("PickupPointCard").component,
  args: { ...{}, ...getFixture("PickupPointCard").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    address: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-pickuppointcard",
    docs: {
      description: { component: "Pickup Point Card using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PickupPointCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PickupPointCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "address", expression: '"Chennai, India"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PickupPointCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PickupPointCard label="Book ride" address="Chennai, India" onPress={() => undefined} />',
    },
  },
};
