import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/ProfileCompletionCard",
  id: "rides-profilecompletioncard",
  component: getFixture("ProfileCompletionCard").component,
  args: { ...{}, ...getFixture("ProfileCompletionCard").props },
  argTypes: {
    percent: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-profilecompletioncard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ProfileCompletionCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ProfileCompletionCard",
      fields: [{ name: "percent", expression: "85" }],
      explicit: [],
      defaults: {},
      imports: 'import { ProfileCompletionCard } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ProfileCompletionCard percent={85} />",
    },
  },
};
