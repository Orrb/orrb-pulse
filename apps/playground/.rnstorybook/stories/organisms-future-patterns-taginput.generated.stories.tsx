import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/TagInput",
  id: "organisms-future-patterns-taginput",
  component: getFixture("TagInput").component,
  args: { ...{ maxTags: 10, label: "Tags" }, ...getFixture("TagInput").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Tags"' },
      },
    },
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
    maxTags: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "10" },
      },
    },
    defaultValue: {
      control: false,
      description: "Initial value for uncontrolled use.",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((tags: string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((tags: string[]) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-taginput",
    docs: {
      description: {
        component:
          "Creates and removes bounded, case-insensitively unique text tags.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TagInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TagInput",
      fields: [
        { name: "defaultValue", expression: '["Daily commute","Shared ride"]' },
        { name: "maxTags", expression: "5" },
      ],
      explicit: [],
      defaults: { defaultValue: "[]", maxTags: "10", label: '"Tags"' },
      imports: 'import { TagInput } from "@orrb/pulse";',
      setup: "",
      code: '<TagInput defaultValue={["Daily commute","Shared ride"]} maxTags={5} />',
    },
  },
};
export const Example1: Story = {
  name: "Empty",
  args: { defaultValue: [] },
  render: (args) => <InteractiveExample name="TagInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TagInput",
      fields: [
        { name: "defaultValue", expression: '["Daily commute","Shared ride"]' },
        { name: "maxTags", expression: "5" },
      ],
      explicit: ["defaultValue"],
      defaults: { defaultValue: "[]", maxTags: "10", label: '"Tags"' },
      imports: 'import { TagInput } from "@orrb/pulse";',
      setup: "",
      code: "<TagInput defaultValue={[]} maxTags={5} />",
    },
  },
};
export const Example2: Story = {
  name: "At limit",
  args: { maxTags: 2 },
  render: (args) => <InteractiveExample name="TagInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TagInput",
      fields: [
        { name: "defaultValue", expression: '["Daily commute","Shared ride"]' },
        { name: "maxTags", expression: "5" },
      ],
      explicit: ["maxTags"],
      defaults: { defaultValue: "[]", maxTags: "10", label: '"Tags"' },
      imports: 'import { TagInput } from "@orrb/pulse";',
      setup: "",
      code: '<TagInput defaultValue={["Daily commute","Shared ride"]} maxTags={2} />',
    },
  },
};
