import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/VerifiedProfileBadge",
  id: "rides-verifiedprofilebadge",
  component: getFixture("VerifiedProfileBadge").component,
  args: { ...{}, ...getFixture("VerifiedProfileBadge").props },
  argTypes: {},
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-verifiedprofilebadge",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="VerifiedProfileBadge" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "VerifiedProfileBadge",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { VerifiedProfileBadge } from "@orrb/pulse-rides";',
      setup: "",
      code: "<VerifiedProfileBadge />",
    },
  },
};
