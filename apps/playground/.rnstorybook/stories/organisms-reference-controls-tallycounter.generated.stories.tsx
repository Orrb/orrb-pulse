import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/TallyCounter",
  id: "organisms-reference-controls-tallycounter",
  component: getFixture("TallyCounter").component,
  args: {
    ...{ min: 0, max: 99, step: 1, label: "Quantity", disabled: false },
    ...getFixture("TallyCounter").props,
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
    pulseDocId: "organisms-reference-controls-tallycounter",
    docs: {
      description: {
        component:
          "Compatibility name for Counter. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TallyCounter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TallyCounter",
      fields: [
        { name: "value", expression: "50" },
        { name: "onChange", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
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
      imports: 'import { TallyCounter } from "@orrb/pulse";',
      setup: "",
      code: '<TallyCounter value={50} onChange={() => undefined} label="Book ride" />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="TallyCounter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TallyCounter",
      fields: [
        { name: "value", expression: "50" },
        { name: "onChange", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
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
      imports: 'import { TallyCounter } from "@orrb/pulse";',
      setup: "",
      code: '<TallyCounter value={50} onChange={() => undefined} label="Book ride" disabled />',
    },
  },
};
