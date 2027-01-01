import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/ContactActionSheet",
  id: "rides-contactactionsheet",
  component: getFixture("ContactActionSheet").component,
  args: { ...{}, ...getFixture("ContactActionSheet").props },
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
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onMessage: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    onCall: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-contactactionsheet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ContactActionSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ContactActionSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "name", expression: '"Ananya Rao"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ContactActionSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ContactActionSheet open={false} onClose={() => undefined} name="Ananya Rao" />',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="ContactActionSheet" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ContactActionSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "name", expression: '"Ananya Rao"' },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { ContactActionSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ContactActionSheet open onClose={() => undefined} name="Ananya Rao" />',
    },
  },
};
