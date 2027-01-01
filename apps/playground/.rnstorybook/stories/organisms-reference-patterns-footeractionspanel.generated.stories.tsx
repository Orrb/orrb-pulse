import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/FooterActionsPanel",
  id: "organisms-reference-patterns-footeractionspanel",
  component: getFixture("FooterActionsPanel").component,
  args: {
    ...{
      primaryLabel: "Continue",
      secondaryLabel: "Cancel",
      loading: false,
      disabled: false,
    },
    ...getFixture("FooterActionsPanel").props,
  },
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    primaryLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Continue"' },
      },
    },
    secondaryLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Cancel"' },
      },
    },
    onPrimary: {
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
    onSecondary: {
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
    pulseDocId: "organisms-reference-patterns-footeractionspanel",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="FooterActionsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FooterActionsPanel",
      fields: [
        { name: "primaryLabel", expression: '"Book Ride"' },
        { name: "secondaryLabel", expression: '"Cancel"' },
        { name: "onPrimary", expression: "()=>undefined" },
        { name: "onSecondary", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        primaryLabel: '"Continue"',
        secondaryLabel: '"Cancel"',
        loading: "false",
        disabled: "false",
      },
      imports: 'import { FooterActionsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<FooterActionsPanel\n  primaryLabel="Book Ride"\n  onPrimary={() => undefined}\n  onSecondary={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => (
    <InteractiveExample name="FooterActionsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FooterActionsPanel",
      fields: [
        { name: "primaryLabel", expression: '"Book Ride"' },
        { name: "secondaryLabel", expression: '"Cancel"' },
        { name: "onPrimary", expression: "()=>undefined" },
        { name: "onSecondary", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: {
        primaryLabel: '"Continue"',
        secondaryLabel: '"Cancel"',
        loading: "false",
        disabled: "false",
      },
      imports: 'import { FooterActionsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<FooterActionsPanel\n  primaryLabel="Book Ride"\n  onPrimary={() => undefined}\n  onSecondary={() => undefined}\n  loading\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="FooterActionsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FooterActionsPanel",
      fields: [
        { name: "primaryLabel", expression: '"Book Ride"' },
        { name: "secondaryLabel", expression: '"Cancel"' },
        { name: "onPrimary", expression: "()=>undefined" },
        { name: "onSecondary", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        primaryLabel: '"Continue"',
        secondaryLabel: '"Cancel"',
        loading: "false",
        disabled: "false",
      },
      imports: 'import { FooterActionsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<FooterActionsPanel\n  primaryLabel="Book Ride"\n  onPrimary={() => undefined}\n  onSecondary={() => undefined}\n  disabled\n/>',
    },
  },
};
