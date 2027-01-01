import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/RangeSlider",
  id: "molecules-inputs-rangeslider",
  component: getFixture("RangeSlider").component,
  args: {
    ...{
      min: 0,
      max: 100,
      step: 1,
      label: "Range",
      showValue: true,
      disabled: false,
    },
    ...getFixture("RangeSlider").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Range"' },
      },
    },
    value: {
      control: false,
      description: "Lower and upper values.",
      type: { name: "other", value: "[number, number]", required: true },
      table: { type: { summary: "[number, number]" } },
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(value: [number, number]) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(value: [number, number]) => void" },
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
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-rangeslider",
    docs: {
      description: {
        component: "Selects lower and upper values within one bounded range.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RangeSlider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RangeSlider",
      fields: [
        { name: "label", expression: '"Fare per seat"' },
        { name: "value", expression: "[80,220]" },
        { name: "min", expression: "0" },
        { name: "max", expression: "400" },
        { name: "step", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Range"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
      },
      imports: 'import { RangeSlider } from "@orrb/pulse";',
      setup: "",
      code: '<RangeSlider\n  label="Fare per seat"\n  value={[80,220]}\n  max={400}\n  step={10}\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Show value off",
  args: { showValue: false },
  render: (args) => <InteractiveExample name="RangeSlider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RangeSlider",
      fields: [
        { name: "label", expression: '"Fare per seat"' },
        { name: "value", expression: "[80,220]" },
        { name: "min", expression: "0" },
        { name: "max", expression: "400" },
        { name: "step", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["showValue"],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Range"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
      },
      imports: 'import { RangeSlider } from "@orrb/pulse";',
      setup: "",
      code: '<RangeSlider\n  label="Fare per seat"\n  value={[80,220]}\n  max={400}\n  step={10}\n  onChange={() => undefined}\n  showValue={false}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="RangeSlider" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RangeSlider",
      fields: [
        { name: "label", expression: '"Fare per seat"' },
        { name: "value", expression: "[80,220]" },
        { name: "min", expression: "0" },
        { name: "max", expression: "400" },
        { name: "step", expression: "10" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        min: "0",
        max: "100",
        step: "1",
        label: '"Range"',
        showValue: "true",
        formatValue: "String",
        disabled: "false",
      },
      imports: 'import { RangeSlider } from "@orrb/pulse";',
      setup: "",
      code: '<RangeSlider\n  label="Fare per seat"\n  value={[80,220]}\n  max={400}\n  step={10}\n  onChange={() => undefined}\n  disabled\n/>',
    },
  },
};
