import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/StepperHeaderPanel",
  id: "organisms-reference-patterns-stepperheaderpanel",
  component: getFixture("StepperHeaderPanel").component,
  args: { ...{}, ...getFixture("StepperHeaderPanel").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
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
    pulseDocId: "organisms-reference-patterns-stepperheaderpanel",
    docs: {
      description: {
        component: "Stepper Header Panel using the supplied title, steps.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="StepperHeaderPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "StepperHeaderPanel",
      fields: [
        { name: "title", expression: '"Booking"' },
        {
          name: "steps",
          expression: '["Select ride","Review fare","Confirm"]',
        },
        { name: "current", expression: "1" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { StepperHeaderPanel } from "@orrb/pulse";',
      setup: "",
      code: '<StepperHeaderPanel\n  title="Booking"\n  steps={["Select ride","Review fare","Confirm"]}\n  current={1}\n/>',
    },
  },
};
