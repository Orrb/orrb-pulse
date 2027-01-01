import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/DropOffPointCard",
  id: "rides-dropoffpointcard",
  component: getFixture("DropOffPointCard").component,
  args: { ...{}, ...getFixture("DropOffPointCard").props },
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
    pulseDocId: "rides-dropoffpointcard",
    docs: {
      description: {
        component: "Drop Off Point Card using the supplied label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DropOffPointCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DropOffPointCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "address", expression: '"Chennai, India"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DropOffPointCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<DropOffPointCard label="Book ride" address="Chennai, India" onPress={() => undefined} />',
    },
  },
};
