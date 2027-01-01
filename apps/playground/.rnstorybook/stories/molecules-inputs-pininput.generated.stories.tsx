import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/PINInput",
  id: "molecules-inputs-pininput",
  component: getFixture("PINInput").component,
  args: { ...{}, ...getFixture("PINInput").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    length: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    secure: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    autoFill: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-pininput",
    docs: {
      description: { component: "Accepts a personal identification code." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PINInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PINInput",
      fields: [
        { name: "label", expression: '"Pickup PIN"' },
        { name: "value", expression: '"48"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PINInput } from "@orrb/pulse";',
      setup: "",
      code: '<PINInput label="Pickup PIN" value="48" onChange={() => undefined} />',
    },
  },
};
