import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/GroupMemberCard",
  id: "rides-groupmembercard",
  component: getFixture("GroupMemberCard").component,
  args: { ...{}, ...getFixture("GroupMemberCard").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onRemove: {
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
    pulseDocId: "rides-groupmembercard",
    docs: {
      description: {
        component:
          "Compatibility name for TrustedContactCard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="GroupMemberCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "GroupMemberCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { GroupMemberCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<GroupMemberCard name="Ananya Rao" detail="Adyar · 8:15 AM" />',
    },
  },
};
