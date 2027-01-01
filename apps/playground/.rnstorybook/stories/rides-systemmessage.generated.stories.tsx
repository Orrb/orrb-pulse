import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/SystemMessage",
  id: "rides-systemmessage",
  component: getFixture("SystemMessage").component,
  args: { ...{}, ...getFixture("SystemMessage").props },
  argTypes: {
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-systemmessage",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SystemMessage" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SystemMessage",
      fields: [{ name: "message", expression: '"Your ride is ready"' }],
      explicit: [],
      defaults: {},
      imports: 'import { SystemMessage } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SystemMessage message="Your ride is ready" />',
    },
  },
};
