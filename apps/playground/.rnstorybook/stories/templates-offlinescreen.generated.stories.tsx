import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/OfflineScreen",
  id: "templates-offlinescreen",
  component: getFixture("OfflineScreen").component,
  args: { ...{}, ...getFixture("OfflineScreen").props },
  argTypes: {
    onRetry: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-offlinescreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="OfflineScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "OfflineScreen",
      fields: [{ name: "onRetry", expression: "() => undefined" }],
      explicit: [],
      defaults: {},
      imports: 'import { OfflineScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: "<OfflineScreen onRetry={() => undefined} />",
    },
  },
};
