import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/Stepper",
  id: "mobile-navigation-stepper",
  component: getFixture("Stepper").component,
  args: { ...{}, ...getFixture("Stepper").props },
  argTypes: {
    steps: {
      control: false,
      description: "",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    current: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-navigation-stepper",
    docs: {
      description: {
        component: "Represents progress through an ordered workflow.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Stepper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stepper",
      fields: [
        { name: "steps", expression: '["Example steps"]' },
        { name: "current", expression: "1" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { Stepper } from "@orrb/pulse";',
      setup: "",
      code: '<Stepper steps={["Example steps"]} current={1} />',
    },
  },
};
