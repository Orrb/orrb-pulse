import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/NavigationHeader",
  id: "mobile-navigation-navigationheader",
  component: getFixture("NavigationHeader").component,
  args: { ...{}, ...getFixture("NavigationHeader").props },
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
    onBack: {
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
    actions: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-navigation-navigationheader",
    docs: {
      description: {
        component:
          "Compatibility name for AppBar. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NavigationHeader" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationHeader",
      fields: [{ name: "title", expression: '"Your upcoming commute"' }],
      explicit: [],
      defaults: {},
      imports: 'import { NavigationHeader } from "@orrb/pulse";',
      setup: "",
      code: '<NavigationHeader title="Your upcoming commute" />',
    },
  },
};
