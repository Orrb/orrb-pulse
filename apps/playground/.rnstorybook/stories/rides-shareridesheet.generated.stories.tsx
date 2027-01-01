import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/ShareRideSheet",
  id: "rides-shareridesheet",
  component: getFixture("ShareRideSheet").component,
  args: { ...{}, ...getFixture("ShareRideSheet").props },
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
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-shareridesheet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ShareRideSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ShareRideSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "message", expression: '"Your ride is ready"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ShareRideSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ShareRideSheet open={false} onClose={() => undefined} message="Your ride is ready" />',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="ShareRideSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ShareRideSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "message", expression: '"Your ride is ready"' },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { ShareRideSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ShareRideSheet open onClose={() => undefined} message="Your ride is ready" />',
    },
  },
};
