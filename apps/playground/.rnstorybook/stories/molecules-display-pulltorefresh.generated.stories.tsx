import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/PullToRefresh",
  id: "molecules-display-pulltorefresh",
  component: getFixture("PullToRefresh").component,
  args: { ...{}, ...getFixture("PullToRefresh").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    refreshing: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onRefresh: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-pulltorefresh",
    docs: {
      description: {
        component: "Pull To Refresh using the supplied children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PullToRefresh" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PullToRefresh",
      fields: [
        { name: "refreshing", expression: "false" },
        { name: "onRefresh", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { PullToRefresh } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<PullToRefresh\n  refreshing={false}\n  onRefresh={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</PullToRefresh>",
    },
  },
};
