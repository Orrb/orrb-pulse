import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/VersionCard",
  id: "organisms-reference-data-versioncard",
  component: getFixture("VersionCard").component,
  args: {
    ...{ title: "Release", current: false },
    ...getFixture("VersionCard").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Release"' },
      },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    version: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    date: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    current: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onSelect: {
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
    pulseDocId: "organisms-reference-data-versioncard",
    docs: {
      description: {
        component: "Version Card using the supplied title, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="VersionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VersionCard",
      fields: [
        { name: "version", expression: '"0.4.0"' },
        { name: "title", expression: '"Pulse"' },
        { name: "description", expression: '"Mobile experience updates"' },
        { name: "current", expression: "true" },
      ],
      explicit: [],
      defaults: { title: '"Release"', current: "false" },
      imports: 'import { VersionCard } from "@orrb/pulse";',
      setup: "",
      code: '<VersionCard version="0.4.0" title="Pulse" description="Mobile experience updates" current />',
    },
  },
};
export const Example1: Story = {
  name: "Current on",
  args: { current: true },
  render: (args) => <InteractiveExample name="VersionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VersionCard",
      fields: [
        { name: "version", expression: '"0.4.0"' },
        { name: "title", expression: '"Pulse"' },
        { name: "description", expression: '"Mobile experience updates"' },
        { name: "current", expression: "true" },
      ],
      explicit: ["current"],
      defaults: { title: '"Release"', current: "false" },
      imports: 'import { VersionCard } from "@orrb/pulse";',
      setup: "",
      code: '<VersionCard version="0.4.0" title="Pulse" description="Mobile experience updates" current />',
    },
  },
};
