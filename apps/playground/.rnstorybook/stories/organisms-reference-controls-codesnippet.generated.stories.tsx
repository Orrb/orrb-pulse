import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/CodeSnippet",
  id: "organisms-reference-controls-codesnippet",
  component: getFixture("CodeSnippet").component,
  args: {
    ...{ language: "tsx", editable: false },
    ...getFixture("CodeSnippet").props,
  },
  argTypes: {
    code: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    language: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"tsx"' },
      },
    },
    editable: {
      control: "boolean",
      description: "Allows text editing.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-codesnippet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CodeSnippet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CodeSnippet",
      fields: [
        {
          name: "code",
          expression: '"<Button variant=\\"primary\\">Book Ride</Button>"',
        },
      ],
      explicit: [],
      defaults: { language: '"tsx"', editable: "false" },
      imports: 'import { CodeSnippet } from "@orrb/pulse";',
      setup: "",
      code: '<CodeSnippet code={"<Button variant=\\"primary\\">Book Ride</Button>"} />',
    },
  },
};
export const Example1: Story = {
  name: "Editable on",
  args: { editable: true },
  render: (args) => <InteractiveExample name="CodeSnippet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CodeSnippet",
      fields: [
        {
          name: "code",
          expression: '"<Button variant=\\"primary\\">Book Ride</Button>"',
        },
      ],
      explicit: ["editable"],
      defaults: { language: '"tsx"', editable: "false" },
      imports: 'import { CodeSnippet } from "@orrb/pulse";',
      setup: "",
      code: '<CodeSnippet code={"<Button variant=\\"primary\\">Book Ride</Button>"} editable />',
    },
  },
};
