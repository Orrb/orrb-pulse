import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/ConversationListItem",
  id: "rides-conversationlistitem",
  component: getFixture("ConversationListItem").component,
  args: { ...{}, ...getFixture("ConversationListItem").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    preview: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    unread: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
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
    pulseDocId: "rides-conversationlistitem",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ConversationListItem" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ConversationListItem",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "preview", expression: '"Example preview"' },
        { name: "unread", expression: "1" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ConversationListItem } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ConversationListItem\n  name="Ananya Rao"\n  preview="Example preview"\n  unread={1}\n  onPress={() => undefined}\n/>',
    },
  },
};
