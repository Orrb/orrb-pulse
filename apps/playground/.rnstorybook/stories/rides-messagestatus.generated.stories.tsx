import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/MessageStatus",
  id: "rides-messagestatus",
  component: getFixture("MessageStatus").component,
  args: { ...{}, ...getFixture("MessageStatus").props },
  argTypes: {
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-messagestatus",
    docs: {
      description: { component: "Message Status using the supplied status." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MessageStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MessageStatus",
      fields: [{ name: "status", expression: '"Confirmed"' }],
      explicit: [],
      defaults: {},
      imports: 'import { MessageStatus } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MessageStatus status="Confirmed" />',
    },
  },
};
