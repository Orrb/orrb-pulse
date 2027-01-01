import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/NotificationCenterScreen",
  id: "templates-notificationcenterscreen",
  component: getFixture("NotificationCenterScreen").component,
  args: { ...{}, ...getFixture("NotificationCenterScreen").props },
  argTypes: {
    notifications: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; title: string; message: string; time: string; unread?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; title: string; message: string; time: string; unread?: boolean; }[]",
        },
      },
    },
    onOpen: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-notificationcenterscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="NotificationCenterScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "NotificationCenterScreen",
      fields: [
        {
          name: "notifications",
          expression:
            '[{"id":"example-1","title":"Your upcoming commute","message":"Your ride is ready","time":"Example time"}]',
        },
        { name: "onOpen", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { NotificationCenterScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<NotificationCenterScreen\n  notifications={[{"id":"example-1","title":"Your upcoming commute","message":"Your ride is ready","time":"Example time"}]}\n  onOpen={() => undefined}\n/>',
    },
  },
};
