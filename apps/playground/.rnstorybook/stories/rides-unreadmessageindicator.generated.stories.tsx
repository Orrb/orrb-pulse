import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/UnreadMessageIndicator",
  id: "rides-unreadmessageindicator",
  component: getFixture("UnreadMessageIndicator").component,
  args: { ...{}, ...getFixture("UnreadMessageIndicator").props },
  argTypes: {
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-unreadmessageindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="UnreadMessageIndicator" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "UnreadMessageIndicator",
      fields: [{ name: "count", expression: "3" }],
      explicit: [],
      defaults: {},
      imports: 'import { UnreadMessageIndicator } from "@orrb/pulse-rides";',
      setup: "",
      code: "<UnreadMessageIndicator count={3} />",
    },
  },
};
