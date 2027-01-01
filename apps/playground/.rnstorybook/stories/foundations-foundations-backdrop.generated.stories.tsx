import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Surfaces/Backdrop",
  id: "foundations-foundations-backdrop",
  component: getFixture("Backdrop").component,
  args: { ...{ label: "Dismiss" }, ...getFixture("Backdrop").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Dismiss"' },
      },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-foundations-backdrop",
    docs: { description: { component: "Backdrop using the supplied label." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Backdrop" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Backdrop",
      fields: [
        { name: "onPress", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Dismiss"' },
      imports: 'import { Backdrop } from "@orrb/pulse";',
      setup: "",
      code: '<Backdrop onPress={() => undefined} label="Book ride" />',
    },
  },
};
