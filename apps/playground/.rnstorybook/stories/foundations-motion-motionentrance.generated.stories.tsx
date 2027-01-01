import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Motion/MotionEntrance",
  id: "foundations-motion-motionentrance",
  component: getFixture("MotionEntrance").component,
  args: { ...{ animateOnMount: true }, ...getFixture("MotionEntrance").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    duration: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "primitive.motion.normal" },
      },
    },
    animateOnMount: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    transitionKey: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "string | number | undefined",
        required: false,
      },
      table: { type: { summary: "string | number | undefined" } },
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
    pulseDocId: "foundations-motion-motionentrance",
    docs: {
      description: {
        component: "Subtle keyed content fade without decorative bounce.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MotionEntrance" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionEntrance",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "transitionKey", expression: '"ride"' },
      ],
      explicit: [],
      defaults: { duration: "primitive.motion.normal", animateOnMount: "true" },
      imports:
        'import { MotionEntrance } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionEntrance transitionKey="ride"><Text>Example content</Text></MotionEntrance>',
    },
  },
};
export const Example1: Story = {
  name: "Instant",
  args: { duration: 0 },
  render: (args) => <InteractiveExample name="MotionEntrance" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionEntrance",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "transitionKey", expression: '"ride"' },
      ],
      explicit: ["duration"],
      defaults: { duration: "primitive.motion.normal", animateOnMount: "true" },
      imports:
        'import { MotionEntrance } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionEntrance transitionKey="ride" duration={0}><Text>Example content</Text></MotionEntrance>',
    },
  },
};
export const Example2: Story = {
  name: "Skip initial entrance",
  args: { animateOnMount: false },
  render: (args) => <InteractiveExample name="MotionEntrance" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionEntrance",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "transitionKey", expression: '"ride"' },
      ],
      explicit: ["animateOnMount"],
      defaults: { duration: "primitive.motion.normal", animateOnMount: "true" },
      imports:
        'import { MotionEntrance } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionEntrance\n  transitionKey="ride"\n  animateOnMount={false}\n>\n  <Text>Example content</Text>\n</MotionEntrance>',
    },
  },
};
export const Example3: Story = {
  name: "Keyed reveal",
  args: { transitionKey: "active-trip", duration: 280 },
  render: (args) => <InteractiveExample name="MotionEntrance" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionEntrance",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "transitionKey", expression: '"ride"' },
      ],
      explicit: ["transitionKey", "duration"],
      defaults: { duration: "primitive.motion.normal", animateOnMount: "true" },
      imports:
        'import { MotionEntrance } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionEntrance\n  transitionKey="active-trip"\n  duration={280}\n>\n  <Text>Example content</Text>\n</MotionEntrance>',
    },
  },
};
