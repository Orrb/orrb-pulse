import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/Counter",
  id: "molecules-inputs-counter",
  component: getFixture("Counter").component,
  args: {
    ...{ min: 0, max: 99, step: 1, label: "Quantity", disabled: false },
    ...getFixture("Counter").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Names the quantity for assistive technology.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Quantity"' },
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
    defaultValue: {
      control: "number",
      description: "Initial quantity for uncontrolled use.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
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
        defaultValue: { summary: "99" },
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
    pulseDocId: "molecules-inputs-counter",
    docs: {
      description: {
        component:
          "Adjusts a numeric quantity with increment and decrement actions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" value={2} min={1} max={4} onChange={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" value={2} min={1} max={4} onChange={() => undefined} disabled />',
    },
  },
};
export const Example2: Story = {
  name: "Limited quantity",
  args: { min: 1, max: 5, value: 2 },
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["min", "max", "value"],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" value={2} min={1} max={5} onChange={() => undefined} />',
    },
  },
};
export const Example3: Story = {
  name: "At minimum",
  args: { value: 1 },
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" value={1} min={1} max={4} onChange={() => undefined} />',
    },
  },
};
export const Example4: Story = {
  name: "At maximum",
  args: { value: 4 },
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" value={4} min={1} max={4} onChange={() => undefined} />',
    },
  },
};
export const Example5: Story = {
  name: "Uncontrolled",
  args: { value: undefined, defaultValue: 2 },
  render: (args) => <InteractiveExample name="Counter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Counter",
      fields: [
        { name: "label", expression: '"Seats"' },
        { name: "value", expression: "2" },
        { name: "min", expression: "1" },
        { name: "max", expression: "4" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value", "defaultValue"],
      defaults: {
        min: "0",
        max: "99",
        step: "1",
        label: '"Quantity"',
        disabled: "false",
        formatValue: "String",
      },
      imports: 'import { Counter } from "@orrb/pulse";',
      setup: "",
      code: '<Counter label="Seats" min={1} max={4} onChange={() => undefined} defaultValue={2} />',
    },
  },
};
