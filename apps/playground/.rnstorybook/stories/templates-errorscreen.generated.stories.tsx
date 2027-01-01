import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/ErrorScreen",
  id: "templates-errorscreen",
  component: getFixture("ErrorScreen").component,
  args: { ...{}, ...getFixture("ErrorScreen").props },
  argTypes: {
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onRetry: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-errorscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ErrorScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ErrorScreen",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "onRetry", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ErrorScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ErrorScreen message="Your ride is ready" onRetry={() => undefined} />',
    },
  },
};
