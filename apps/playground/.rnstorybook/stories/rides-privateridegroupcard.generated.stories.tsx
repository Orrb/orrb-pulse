import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/PrivateRideGroupCard",
  id: "rides-privateridegroupcard",
  component: getFixture("PrivateRideGroupCard").component,
  args: { ...{}, ...getFixture("PrivateRideGroupCard").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    members: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onView: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-privateridegroupcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PrivateRideGroupCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PrivateRideGroupCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "members", expression: "1" },
        { name: "onView", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PrivateRideGroupCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PrivateRideGroupCard name="Ananya Rao" members={1} onView={() => undefined} />',
    },
  },
};
