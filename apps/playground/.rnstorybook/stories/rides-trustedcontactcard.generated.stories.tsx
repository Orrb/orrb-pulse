import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/TrustedContactCard",
  id: "rides-trustedcontactcard",
  component: getFixture("TrustedContactCard").component,
  args: { ...{}, ...getFixture("TrustedContactCard").props },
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
    pulseDocId: "rides-trustedcontactcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="TrustedContactCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "TrustedContactCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TrustedContactCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<TrustedContactCard name="Ananya Rao" detail="Adyar · 8:15 AM" />',
    },
  },
};
