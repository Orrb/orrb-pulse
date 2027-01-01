import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/ShareButton",
  id: "atoms-actions-sharebutton",
  component: getFixture("ShareButton").component,
  args: { ...{ label: "Share" }, ...getFixture("ShareButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Share"' },
      },
    },
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((e: unknown) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: unknown) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-actions-sharebutton",
    docs: {
      description: { component: "Share Button using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ShareButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ShareButton",
      fields: [
        { name: "label", expression: '"Share ride"' },
        { name: "message", expression: '"Your ride is ready"' },
      ],
      explicit: [],
      defaults: { label: '"Share"' },
      imports: 'import { ShareButton } from "@orrb/pulse";',
      setup: "",
      code: '<ShareButton label="Share ride" message="Your ride is ready" />',
    },
  },
};
