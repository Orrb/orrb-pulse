import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/ChatComposer",
  id: "rides-chatcomposer",
  component: getFixture("ChatComposer").component,
  args: {
    ...{ placeholder: "Write a message" },
    ...getFixture("ChatComposer").props,
  },
  argTypes: {
    placeholder: {
      control: "text",
      description: "Hint shown when the field is empty.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Write a message"' },
      },
    },
    onSend: {
      control: false,
      description: "",
      type: { name: "other", value: "(text: string) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(text: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-chatcomposer",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChatComposer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChatComposer",
      fields: [{ name: "onSend", expression: "() => undefined" }],
      explicit: [],
      defaults: { placeholder: '"Write a message"' },
      imports: 'import { ChatComposer } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ChatComposer onSend={() => undefined} />",
    },
  },
};
