import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/Slider",
  id: "molecules-inputs-slider",
  component: getFixture("Slider").component,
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
    ...getFixture("Slider").props,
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
    pulseDocId: "molecules-inputs-slider",
    docs: {
      description: {
        component: "Selects a numeric value along a bounded range.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider label="Detour distance" value={4} max={10} onChange={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Show value off",
  args: { showValue: false },
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider\n  label="Detour distance"\n  value={4}\n  max={10}\n  onChange={() => undefined}\n  showValue={false}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider label="Detour distance" value={4} max={10} onChange={() => undefined} disabled />',
    },
  },
};
export const Example3: Story = {
  name: "Decimal steps",
  args: { value: 0.3, min: 0, max: 1, step: 0.1 },
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value", "min", "max", "step"],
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider\n  label="Detour distance"\n  value={0.3}\n  min={0}\n  max={1}\n  onChange={() => undefined}\n  step={0.1}\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Precise entry",
  args: { showStepper: true },
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["showStepper"],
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider label="Detour distance" value={4} max={10} onChange={() => undefined} showStepper />',
    },
  },
};
export const Example5: Story = {
  name: "Uncontrolled",
  args: { value: undefined, defaultValue: 6 },
  render: (args) => <InteractiveExample name="Slider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Slider",
      fields: [
        { name: "label", expression: '"Detour distance"' },
        { name: "value", expression: "4" },
        { name: "min", expression: "0" },
        { name: "max", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value", "defaultValue"],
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
      imports: 'import { Slider } from "@orrb/pulse";',
      setup: "",
      code: '<Slider label="Detour distance" max={10} onChange={() => undefined} defaultValue={6} />',
    },
  },
};
