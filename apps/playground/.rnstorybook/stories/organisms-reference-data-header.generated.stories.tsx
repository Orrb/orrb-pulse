import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/Header",
  id: "organisms-reference-data-header",
  component: getFixture("Header").component,
  args: { ...{}, ...getFixture("Header").props },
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
    action: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-header",
    docs: { description: { component: "Header using the supplied title." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Header" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Header",
      fields: [{ name: "title", expression: '"Your upcoming commute"' }],
      explicit: [],
      defaults: {},
      imports: 'import { Header } from "@orrb/pulse";',
      setup: "",
      code: '<Header title="Your upcoming commute" />',
    },
  },
};
