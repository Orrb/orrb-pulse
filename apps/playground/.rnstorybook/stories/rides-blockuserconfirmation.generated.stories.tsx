import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/BlockUserConfirmation",
  id: "rides-blockuserconfirmation",
  component: getFixture("BlockUserConfirmation").component,
  args: { ...{}, ...getFixture("BlockUserConfirmation").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-blockuserconfirmation",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="BlockUserConfirmation" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "BlockUserConfirmation",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { BlockUserConfirmation } from "@orrb/pulse-rides";',
      setup: "",
      code: '<BlockUserConfirmation\n  name="Ananya Rao"\n  open={false}\n  onClose={() => undefined}\n  onConfirm={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="BlockUserConfirmation" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "BlockUserConfirmation",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onConfirm", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { BlockUserConfirmation } from "@orrb/pulse-rides";',
      setup: "",
      code: '<BlockUserConfirmation\n  name="Ananya Rao"\n  open\n  onClose={() => undefined}\n  onConfirm={() => undefined}\n/>',
    },
  },
};
