import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/RequestAccess",
  id: "organisms-future-patterns-requestaccess",
  component: getFixture("RequestAccess").component,
  args: {
    ...{ resource: "this resource", loading: false },
    ...getFixture("RequestAccess").props,
  },
  argTypes: {
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    error: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onRequest: {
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
    resource: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"this resource"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-requestaccess",
    docs: {
      description: {
        component:
          "Collects an access-request reason and exposes submission and failure states.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RequestAccess" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RequestAccess",
      fields: [
        { name: "resource", expression: '"the maintenance report"' },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { resource: '"this resource"', loading: "false" },
      imports: 'import { RequestAccess } from "@orrb/pulse";',
      setup: "",
      code: '<RequestAccess resource="the maintenance report" onRequest={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="RequestAccess" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RequestAccess",
      fields: [
        { name: "resource", expression: '"the maintenance report"' },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: { resource: '"this resource"', loading: "false" },
      imports: 'import { RequestAccess } from "@orrb/pulse";',
      setup: "",
      code: '<RequestAccess resource="the maintenance report" onRequest={() => undefined} loading />',
    },
  },
};
export const Example2: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => <InteractiveExample name="RequestAccess" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RequestAccess",
      fields: [
        { name: "resource", expression: '"the maintenance report"' },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["error"],
      defaults: { resource: '"this resource"', loading: "false" },
      imports: 'import { RequestAccess } from "@orrb/pulse";',
      setup: "",
      code: '<RequestAccess\n  resource="the maintenance report"\n  onRequest={() => undefined}\n  error="Choose a valid pickup point"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Request failed",
  args: { error: "The request could not be sent." },
  render: (args) => <InteractiveExample name="RequestAccess" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RequestAccess",
      fields: [
        { name: "resource", expression: '"the maintenance report"' },
        { name: "onRequest", expression: "()=>undefined" },
      ],
      explicit: ["error"],
      defaults: { resource: '"this resource"', loading: "false" },
      imports: 'import { RequestAccess } from "@orrb/pulse";',
      setup: "",
      code: '<RequestAccess\n  resource="the maintenance report"\n  onRequest={() => undefined}\n  error="The request could not be sent."\n/>',
    },
  },
};
