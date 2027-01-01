import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/ProgressStepper",
  id: "mobile-navigation-progressstepper",
  component: getFixture("ProgressStepper").component,
  args: { ...{}, ...getFixture("ProgressStepper").props },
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
    pulseDocId: "mobile-navigation-progressstepper",
    docs: {
      description: { component: "Progress Stepper using the supplied steps." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ProgressStepper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ProgressStepper",
      fields: [
        { name: "steps", expression: '["Example steps"]' },
        { name: "current", expression: "1" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ProgressStepper } from "@orrb/pulse";',
      setup: "",
      code: '<ProgressStepper steps={["Example steps"]} current={1} />',
    },
  },
};
