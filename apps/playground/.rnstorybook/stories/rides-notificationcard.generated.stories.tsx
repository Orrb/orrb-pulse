import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/NotificationCard",
  id: "rides-notificationcard",
  component: getFixture("NotificationCard").component,
  args: { ...{}, ...getFixture("NotificationCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    time: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    unread: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-notificationcard",
    docs: {
      description: { component: "Notification Card using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NotificationCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NotificationCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "time", expression: '"Example time"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { NotificationCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<NotificationCard\n  title="Your upcoming commute"\n  message="Your ride is ready"\n  time="Example time"\n  onPress={() => undefined}\n/>',
    },
  },
};
