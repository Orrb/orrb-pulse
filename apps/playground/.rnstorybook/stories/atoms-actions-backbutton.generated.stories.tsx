import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/BackButton",
  id: "atoms-actions-backbutton",
  component: getFixture("BackButton").component,
  args: { ...{ label: "Back" }, ...getFixture("BackButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Back"' },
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
    pulseDocId: "atoms-actions-backbutton",
    docs: {
      description: { component: "Back Button using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="BackButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "BackButton",
      fields: [
        { name: "label", expression: '"Back"' },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { label: '"Back"' },
      imports: 'import { BackButton } from "@orrb/pulse";',
      setup: "",
      code: "<BackButton onPress={() => undefined} />",
    },
  },
};
