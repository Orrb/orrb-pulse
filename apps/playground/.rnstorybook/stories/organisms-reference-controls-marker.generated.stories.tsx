import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Identity & status/Marker",
  id: "organisms-reference-controls-marker",
  component: getFixture("Marker").component,
  args: { ...{ selected: false }, ...getFixture("Marker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    color: {
      control: "color",
      description: "Explicit color; overrides the theme.",
      type: { name: "other", value: "string | undefined", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-marker",
    docs: { description: { component: "Marker using the supplied label." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Marker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Marker",
      fields: [
        { name: "label", expression: '"Pickup point"' },
        { name: "selected", expression: "true" },
      ],
      explicit: [],
      defaults: { selected: "false" },
      imports: 'import { Marker } from "@orrb/pulse";',
      setup: "",
      code: '<Marker label="Pickup point" selected />',
    },
  },
};
export const Example1: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="Marker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Marker",
      fields: [
        { name: "label", expression: '"Pickup point"' },
        { name: "selected", expression: "true" },
      ],
      explicit: ["selected"],
      defaults: { selected: "false" },
      imports: 'import { Marker } from "@orrb/pulse";',
      setup: "",
      code: '<Marker label="Pickup point" selected />',
    },
  },
};
