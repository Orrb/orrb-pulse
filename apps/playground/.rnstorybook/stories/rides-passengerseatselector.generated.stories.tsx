import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/PassengerSeatSelector",
  id: "rides-passengerseatselector",
  component: getFixture("PassengerSeatSelector").component,
  args: {
    ...{ max: 4, variant: "counter", disabled: false },
    ...getFixture("PassengerSeatSelector").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    variant: {
      control: "radio",
      options: ["counter", "segmented"],
      description: "Visual or functional variant.",
      type: { name: "enum", value: ["counter", "segmented"], required: false },
      table: {
        type: { summary: '"counter" | "segmented" | undefined' },
        defaultValue: { summary: '"counter"' },
      },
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
      type: { name: "other", value: "(n: number) => void", required: true },
      table: { category: "Events", type: { summary: "(n: number) => void" } },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "4" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-passengerseatselector",
    docs: {
      description: {
        component:
          "Bounded seat selection using a counter or gliding segments.",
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
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: "<PassengerSeatSelector value={1} max={2} onChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Variant: Counter",
  args: { variant: "counter" },
  render: (args) => (
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerSeatSelector value={1} max={2} onChange={() => undefined} variant="counter" />',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Segmented",
  args: { variant: "segmented" },
  render: (args) => (
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerSeatSelector value={1} max={2} onChange={() => undefined} variant="segmented" />',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: "<PassengerSeatSelector value={1} max={2} onChange={() => undefined} disabled />",
    },
  },
};
export const Example4: Story = {
  name: "Sold out",
  args: { max: 0 },
  render: (args) => (
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["max"],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: "<PassengerSeatSelector value={1} max={0} onChange={() => undefined} />",
    },
  },
};
export const Example5: Story = {
  name: "Large capacity",
  args: { max: 6, variant: "segmented" },
  render: (args) => (
    <InteractiveExample name="PassengerSeatSelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerSeatSelector",
      fields: [
        { name: "value", expression: "1" },
        { name: "max", expression: "2" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["max", "variant"],
      defaults: { max: "4", variant: '"counter"', disabled: "false" },
      imports: 'import { PassengerSeatSelector } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerSeatSelector value={1} max={6} onChange={() => undefined} variant="segmented" />',
    },
  },
};
