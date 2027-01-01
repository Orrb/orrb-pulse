import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/MotionMenu",
  id: "foundations-motion-motionmenu",
  component: getFixture("MotionMenu").component,
  args: { ...{ origin: "top" }, ...getFixture("MotionMenu").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    origin: {
      control: "select",
      options: ["top", "bottom"],
      description: "",
      type: { name: "enum", value: ["top", "bottom"], required: false },
      table: {
        type: { summary: '"top" | "bottom" | undefined' },
        defaultValue: { summary: '"top"' },
      },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-motion-motionmenu",
    docs: {
      description: {
        component:
          "Scales and fades from the trigger edge; closing reverses the same transition.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MotionMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionMenu",
      fields: [
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { origin: '"top"' },
      imports:
        'import { MotionMenu } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionMenu open={false}><Text>Your morning commute</Text></MotionMenu>",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="MotionMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionMenu",
      fields: [
        { name: "open", expression: "false" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["open"],
      defaults: { origin: '"top"' },
      imports:
        'import { MotionMenu } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionMenu open><Text>Your morning commute</Text></MotionMenu>",
    },
  },
};
