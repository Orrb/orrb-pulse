import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/ProgressCard",
  id: "molecules-display-progresscard",
  component: getFixture("ProgressCard").component,
  args: { ...{}, ...getFixture("ProgressCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-progresscard",
    docs: {
      description: {
        component: "Progress Card using the supplied title, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ProgressCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ProgressCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: "50" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ProgressCard } from "@orrb/pulse";',
      setup: "",
      code: '<ProgressCard title="Your upcoming commute" value={50} />',
    },
  },
};
