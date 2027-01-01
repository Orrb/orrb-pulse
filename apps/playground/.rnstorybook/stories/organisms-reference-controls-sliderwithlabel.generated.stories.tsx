import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/SliderWithLabel",
  id: "organisms-reference-controls-sliderwithlabel",
  component: getFixture("SliderWithLabel").component,
  args: {
    ...{
      min: 0,
      max: 100,
      step: 1,
      label: "Value",
      showValue: true,
      disabled: false,
      showStepper: false,
    },
    ...getFixture("SliderWithLabel").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Value"' },
      },
    },
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    min: {
      control: "number",
      description: "Smallest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "100" },
      },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    showValue: {
      control: "boolean",
      description: "Show the current value beside the label.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    defaultValue: {
      control: "number",
      description: "Initial value for uncontrolled use.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    showStepper: {
      control: "boolean",
      description: "Adds increment and decrement buttons for precise entry.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    formatValue: {
      control: false,
      description: "Formats the visible and announced value.",
      type: {
        name: "other",
        value: "((value: number) => string) | undefined",
        required: false,
      },
      table: {
        type: { summary: "((value: number) => string) | undefined" },
        defaultValue: { summary: "String" },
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
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-sliderwithlabel",
    docs: {
      description: {
        component:
          "Compatibility name for Slider. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SliderWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SliderWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "value", expression: "50" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Value"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
        showStepper: "false",
      },
      imports: 'import { SliderWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SliderWithLabel label="Book ride" value={50} onChange={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Show value off",
  args: { showValue: false },
  render: (args) => <InteractiveExample name="SliderWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SliderWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "value", expression: "50" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: ["showValue"],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Value"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
        showStepper: "false",
      },
      imports: 'import { SliderWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SliderWithLabel label="Book ride" value={50} onChange={() => undefined} showValue={false} />',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SliderWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SliderWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "value", expression: "50" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Value"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
        showStepper: "false",
      },
      imports: 'import { SliderWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SliderWithLabel label="Book ride" value={50} onChange={() => undefined} disabled />',
    },
  },
};
