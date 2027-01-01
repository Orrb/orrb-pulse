import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Motion/MotionCollapse",
  id: "foundations-motion-motioncollapse",
  component: getFixture("MotionCollapse").component,
  args: { ...{ keepMounted: false }, ...getFixture("MotionCollapse").props },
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
    duration: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "primitive.motion.normal" },
      },
    },
    keepMounted: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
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
    pulseDocId: "foundations-motion-motioncollapse",
    docs: {
      description: {
        component:
          "Measured height and opacity disclosure that preserves natural content layout.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: [],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open><Text>Example content</Text></MotionCollapse>",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: ["open"],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open><Text>Example content</Text></MotionCollapse>",
    },
  },
};
export const Example2: Story = {
  name: "Closed",
  args: { open: false },
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: ["open"],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open={false}><Text>Example content</Text></MotionCollapse>",
    },
  },
};
export const Example3: Story = {
  name: "Preserve child state",
  args: { open: false, keepMounted: true },
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: ["open", "keepMounted"],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open={false} keepMounted><Text>Example content</Text></MotionCollapse>",
    },
  },
};
export const Example4: Story = {
  name: "Instant",
  args: { duration: 0 },
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: ["duration"],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open duration={0}><Text>Example content</Text></MotionCollapse>",
    },
  },
};
export const Example5: Story = {
  name: "Measured reveal",
  args: { duration: 280 },
  render: (args) => <InteractiveExample name="MotionCollapse" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionCollapse",
      fields: [
        { name: "open", expression: "true" },
        { name: "children", expression: "boxPreviewNode" },
      ],
      explicit: ["duration"],
      defaults: { duration: "primitive.motion.normal", keepMounted: "false" },
      imports:
        'import { MotionCollapse } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionCollapse open duration={280}><Text>Example content</Text></MotionCollapse>",
    },
  },
};
