import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/KPI",
  id: "organisms-future-patterns-kpi",
  component: getFixture("KPI").component,
  args: { ...{}, ...getFixture("KPI").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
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
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    trend: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    trendLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-kpi",
    docs: {
      description: {
        component:
          "Compatibility name for KPICard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="KPI" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPI",
      fields: [
        { name: "title", expression: '"Completed tasks"' },
        { name: "value", expression: '"42"' },
        { name: "detail", expression: '"This month"' },
        { name: "trend", expression: "12" },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPI } from "@orrb/pulse";',
      setup: "",
      code: '<KPI title="Completed tasks" value="42" detail="This month" trend={12} tone="error" />',
    },
  },
};
