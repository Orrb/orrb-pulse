import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RideCreationScreen",
  id: "templates-ridecreationscreen",
  component: getFixture("RideCreationScreen").component,
  args: { ...{ valid: true }, ...getFixture("RideCreationScreen").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onNext: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    valid: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-ridecreationscreen",
    docs: {
      description: {
        component: "Ride Creation Screen using the supplied children.",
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
    <InteractiveExample name="RideCreationScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideCreationScreen",
      fields: [
        { name: "step", expression: "1" },
        { name: "onNext", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { valid: "true" },
      imports:
        'import { RideCreationScreen } from "@orrb/pulse-rides";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<RideCreationScreen\n  step={1}\n  onNext={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</RideCreationScreen>",
    },
  },
};
