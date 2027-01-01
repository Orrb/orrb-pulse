import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/CloseButton",
  id: "atoms-actions-closebutton",
  component: getFixture("CloseButton").component,
  args: { ...{ label: "Close" }, ...getFixture("CloseButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Close"' },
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
    pulseDocId: "atoms-actions-closebutton",
    docs: {
      description: { component: "Close Button using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CloseButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CloseButton",
      fields: [
        { name: "label", expression: '"Close"' },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { label: '"Close"' },
      imports: 'import { CloseButton } from "@orrb/pulse";',
      setup: "",
      code: "<CloseButton onPress={() => undefined} />",
    },
  },
};
