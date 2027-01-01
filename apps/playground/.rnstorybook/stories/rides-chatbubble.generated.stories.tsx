import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/ChatBubble",
  id: "rides-chatbubble",
  component: getFixture("ChatBubble").component,
  args: { ...{ mine: false }, ...getFixture("ChatBubble").props },
  argTypes: {
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    sender: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    time: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    mine: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-chatbubble",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChatBubble" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChatBubble",
      fields: [{ name: "message", expression: '"Your ride is ready"' }],
      explicit: [],
      defaults: { mine: "false" },
      imports: 'import { ChatBubble } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ChatBubble message="Your ride is ready" />',
    },
  },
};
