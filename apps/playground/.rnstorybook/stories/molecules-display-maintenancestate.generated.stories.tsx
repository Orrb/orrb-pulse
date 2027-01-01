import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/MaintenanceState",
  id: "molecules-display-maintenancestate",
  component: getFixture("MaintenanceState").component,
  args: {
    ...{ actionLabel: "Check again" },
    ...getFixture("MaintenanceState").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: { type: { summary: "Tone | undefined" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    actionLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Check again"' },
      },
    },
    icon: {
      control: "select",
      options: [
        "search",
        "arrow-left",
        "arrow-right",
        "x",
        "check",
        "chevron-down",
        "chevron-right",
        "home",
        "car",
        "message",
        "user",
        "map-pin",
        "calendar",
        "clock",
        "plus",
        "minus",
        "shield",
        "bell",
        "settings",
        "location",
        "wallet",
        "star",
        "share",
        "copy",
        "menu",
        "route",
        "heart",
        "chevron-left",
        "arrow-up",
        "arrow-down",
        "alert",
        "info",
        "wifi-off",
        "eye",
        "eye-off",
        "phone",
      ],
      description: "Overrides the icon chosen from the tone.",
      type: {
        name: "enum",
        value: [
          "search",
          "arrow-left",
          "arrow-right",
          "x",
          "check",
          "chevron-down",
          "chevron-right",
          "home",
          "car",
          "message",
          "user",
          "map-pin",
          "calendar",
          "clock",
          "plus",
          "minus",
          "shield",
          "bell",
          "settings",
          "location",
          "wallet",
          "star",
          "share",
          "copy",
          "menu",
          "route",
          "heart",
          "chevron-left",
          "arrow-up",
          "arrow-down",
          "alert",
          "info",
          "wifi-off",
          "eye",
          "eye-off",
          "phone",
        ],
        required: false,
      },
      table: { type: { summary: "IconName | undefined" } },
    },
    onAction: {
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
    pulseDocId: "molecules-display-maintenancestate",
    docs: {
      description: {
        component: "Maintenance State using the supplied title, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="info"\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="info"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="neutral"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="success"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="warning"\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="MaintenanceState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MaintenanceState",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { actionLabel: '"Check again"' },
      imports: 'import { MaintenanceState } from "@orrb/pulse";',
      setup: "",
      code: '<MaintenanceState\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  onAction={() => undefined}\n  tone="error"\n/>',
    },
  },
};
