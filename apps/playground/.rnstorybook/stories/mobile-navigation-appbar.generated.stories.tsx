import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/AppBar",
  id: "mobile-navigation-appbar",
  component: getFixture("AppBar").component,
  args: { ...{}, ...getFixture("AppBar").props },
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
    pulseDocId: "mobile-navigation-appbar",
    docs: {
      description: {
        component: "Provides a top-level screen heading and actions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AppBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AppBar",
      fields: [{ name: "title", expression: '"Your upcoming commute"' }],
      explicit: [],
      defaults: {},
      imports: 'import { AppBar } from "@orrb/pulse";',
      setup: "",
      code: '<AppBar title="Your upcoming commute" />',
    },
  },
};
