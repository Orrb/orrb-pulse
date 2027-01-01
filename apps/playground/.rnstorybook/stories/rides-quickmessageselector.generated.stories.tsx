import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/QuickMessageSelector",
  id: "rides-quickmessageselector",
  component: getFixture("QuickMessageSelector").component,
  args: { ...{}, ...getFixture("QuickMessageSelector").props },
  argTypes: {
    messages: {
      control: false,
      description: "",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-quickmessageselector",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="QuickMessageSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "QuickMessageSelector",
      fields: [
        { name: "messages", expression: '["Example messages"]' },
        { name: "onSelect", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { QuickMessageSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<QuickMessageSelector messages={["Example messages"]} onSelect={() => undefined} />',
    },
  },
};
