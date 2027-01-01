import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/ChangePickupPINSheet",
  id: "rides-changepickuppinsheet",
  component: getFixture("ChangePickupPINSheet").component,
  args: { ...{ length: 4 }, ...getFixture("ChangePickupPINSheet").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onSave: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(newPIN: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(newPIN: string) => void" },
      },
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
    pulseDocId: "rides-changepickuppinsheet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ChangePickupPINSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ChangePickupPINSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onSave", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { length: "4" },
      imports: 'import { ChangePickupPINSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ChangePickupPINSheet open={false} onClose={() => undefined} onSave={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="ChangePickupPINSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ChangePickupPINSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onSave", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: { length: "4" },
      imports: 'import { ChangePickupPINSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ChangePickupPINSheet open onClose={() => undefined} onSave={() => undefined} />",
    },
  },
};
