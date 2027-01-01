import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/UserPreferenceBadge",
  id: "rides-userpreferencebadge",
  component: getFixture("UserPreferenceBadge").component,
  args: { ...{}, ...getFixture("UserPreferenceBadge").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-userpreferencebadge",
    docs: {
      description: {
        component: "User Preference Badge using the supplied label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="UserPreferenceBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "UserPreferenceBadge",
      fields: [{ name: "label", expression: '"Book ride"' }],
      explicit: [],
      defaults: {},
      imports: 'import { UserPreferenceBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: '<UserPreferenceBadge label="Book ride" />',
    },
  },
};
