import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Identity & status/NavigationBadge",
  id: "organisms-additions-navigationbadge",
  component: getFixture("NavigationBadge").component,
  args: { ...{}, ...getFixture("NavigationBadge").props },
  argTypes: {
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-navigationbadge",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NavigationBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationBadge",
      fields: [{ name: "count", expression: "3" }],
      explicit: [],
      defaults: {},
      imports: 'import { NavigationBadge } from "@orrb/pulse";',
      setup: "",
      code: "<NavigationBadge count={3} />",
    },
  },
};
