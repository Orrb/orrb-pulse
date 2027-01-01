import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/EmergencyActionButton",
  id: "rides-emergencyactionbutton",
  component: getFixture("EmergencyActionButton").component,
  args: { ...{}, ...getFixture("EmergencyActionButton").props },
  argTypes: {
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-emergencyactionbutton",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="EmergencyActionButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EmergencyActionButton",
      fields: [{ name: "onPress", expression: "() => undefined" }],
      explicit: [],
      defaults: {},
      imports: 'import { EmergencyActionButton } from "@orrb/pulse-rides";',
      setup: "",
      code: "<EmergencyActionButton onPress={() => undefined} />",
    },
  },
};
