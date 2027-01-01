import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/ChatScreen",
  id: "templates-chatscreen",
  component: getFixture("ChatScreen").component,
  args: { ...{}, ...getFixture("ChatScreen").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    messages: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; message: string; sender?: string; time?: string; mine?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; message: string; sender?: string; time?: string; mine?: boolean; }[]",
        },
      },
    },
    onSend: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onBack: {
      control: false,
      description: "",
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
    pulseDocId: "templates-chatscreen",
    docs: {
      description: { component: "Chat Screen using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChatScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChatScreen",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        {
          name: "messages",
          expression: '[{"id":"example-1","message":"Your ride is ready"}]',
        },
        { name: "onSend", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ChatScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ChatScreen\n  title="Your upcoming commute"\n  messages={[{"id":"example-1","message":"Your ride is ready"}]}\n  onSend={() => undefined}\n/>',
    },
  },
};
