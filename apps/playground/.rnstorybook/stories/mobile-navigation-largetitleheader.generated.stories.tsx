import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/LargeTitleHeader",
  id: "mobile-navigation-largetitleheader",
  component: getFixture("LargeTitleHeader").component,
  args: { ...{}, ...getFixture("LargeTitleHeader").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    actions: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-navigation-largetitleheader",
    docs: {
      description: {
        component: "Large Title Header using the supplied title.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LargeTitleHeader" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LargeTitleHeader",
      fields: [{ name: "title", expression: '"Your upcoming commute"' }],
      explicit: [],
      defaults: {},
      imports: 'import { LargeTitleHeader } from "@orrb/pulse";',
      setup: "",
      code: '<LargeTitleHeader title="Your upcoming commute" />',
    },
  },
};
