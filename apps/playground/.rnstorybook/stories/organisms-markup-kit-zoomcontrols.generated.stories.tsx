import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/ZoomControls",
  id: "organisms-markup-kit-zoomcontrols",
  component: getFixture("ZoomControls").component,
  args: {
    ...{ defaultValue: 1, min: 1, max: 3, step: 0.25 },
    ...getFixture("ZoomControls").props,
  },
  argTypes: {
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    defaultValue: {
      control: "number",
      description: "Initial value for uncontrolled use.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    min: {
      control: "number",
      description: "Smallest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "3" },
      },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0.25" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: number) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-zoomcontrols",
    docs: {
      description: {
        component:
          "Provides bounded zoom adjustments and reset with optional controlled state.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ZoomControls" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ZoomControls",
      fields: [],
      explicit: [],
      defaults: { defaultValue: "1", min: "1", max: "3", step: "0.25" },
      imports: 'import { ZoomControls } from "@orrb/pulse";',
      setup: "",
      code: "<ZoomControls />",
    },
  },
};
export const Example1: Story = {
  name: "Zoomed in",
  args: { defaultValue: 2 },
  render: (args) => <InteractiveExample name="ZoomControls" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ZoomControls",
      fields: [],
      explicit: ["defaultValue"],
      defaults: { defaultValue: "1", min: "1", max: "3", step: "0.25" },
      imports: 'import { ZoomControls } from "@orrb/pulse";',
      setup: "",
      code: "<ZoomControls defaultValue={2} />",
    },
  },
};
