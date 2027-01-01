import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/CommentCard",
  id: "rides-commentcard",
  component: getFixture("CommentCard").component,
  args: { ...{}, ...getFixture("CommentCard").props },
  argTypes: {
    author: {
      control: "text",
      description: "",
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-commentcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CommentCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CommentCard",
      fields: [
        { name: "author", expression: '"Example author"' },
        { name: "message", expression: '"Your ride is ready"' },
        { name: "time", expression: '"Example time"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CommentCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CommentCard author="Example author" message="Your ride is ready" time="Example time" />',
    },
  },
};
