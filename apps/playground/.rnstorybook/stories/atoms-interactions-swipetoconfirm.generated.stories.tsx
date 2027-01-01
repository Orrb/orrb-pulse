import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Gestures/SwipeToConfirm",
  id: "atoms-interactions-swipetoconfirm",
  component: getFixture("SwipeToConfirm").component,
  args: {
    ...{ label: "Swipe to confirm" },
    ...getFixture("SwipeToConfirm").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Swipe to confirm"' },
      },
    },
    onConfirm: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-swipetoconfirm",
    docs: {
      description: { component: "Swipe To Confirm using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SwipeToConfirm" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwipeToConfirm",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { label: '"Swipe to confirm"' },
      imports: 'import { SwipeToConfirm } from "@orrb/pulse";',
      setup: "",
      code: '<SwipeToConfirm label="Book ride" onConfirm={() => undefined} />',
    },
  },
};
