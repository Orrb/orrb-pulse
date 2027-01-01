import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/NotificationGroup",
  id: "rides-notificationgroup",
  component: getFixture("NotificationGroup").component,
  args: { ...{}, ...getFixture("NotificationGroup").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-notificationgroup",
    docs: {
      description: {
        component: "Notification Group using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NotificationGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NotificationGroup",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { NotificationGroup } from "@orrb/pulse-rides";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<NotificationGroup\n  title="Your upcoming commute"\n>\n  <Text>Your morning commute</Text>\n</NotificationGroup>',
    },
  },
};
