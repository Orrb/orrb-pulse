import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideCancellationSheet",
  id: "rides-ridecancellationsheet",
  component: getFixture("RideCancellationSheet").component,
  args: { ...{}, ...getFixture("RideCancellationSheet").props },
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
    onConfirm: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(reason: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(reason: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridecancellationsheet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="RideCancellationSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideCancellationSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideCancellationSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideCancellationSheet open={false} onClose={() => undefined} onConfirm={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="RideCancellationSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideCancellationSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { RideCancellationSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideCancellationSheet open onClose={() => undefined} onConfirm={() => undefined} />",
    },
  },
};
