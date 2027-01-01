import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/NetworkStatus",
  id: "molecules-display-networkstatus",
  component: getFixture("NetworkStatus").component,
  args: { ...{}, ...getFixture("NetworkStatus").props },
  argTypes: {
    online: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-networkstatus",
    docs: {
      description: { component: "Communicates current network availability." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NetworkStatus" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NetworkStatus",
      fields: [{ name: "online", expression: "false" }],
      explicit: [],
      defaults: {},
      imports: 'import { NetworkStatus } from "@orrb/pulse";',
      setup: "",
      code: "<NetworkStatus online={false} />",
    },
  },
};
