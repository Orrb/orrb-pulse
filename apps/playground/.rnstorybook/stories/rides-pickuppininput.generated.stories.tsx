import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/PickupPINInput",
  id: "rides-pickuppininput",
  component: getFixture("PickupPINInput").component,
  args: { ...{ length: 4 }, ...getFixture("PickupPINInput").props },
  argTypes: {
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
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "4" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-pickuppininput",
    docs: {
      description: { component: "Pickup PIN Input using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PickupPINInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PickupPINInput",
      fields: [
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { length: "4" },
      imports: 'import { PickupPINInput } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PickupPINInput value="sample" onChange={() => undefined} />',
    },
  },
};
