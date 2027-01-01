import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/KPICard",
  id: "molecules-display-kpicard",
  component: getFixture("KPICard").component,
  args: { ...{}, ...getFixture("KPICard").props },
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
    pulseDocId: "molecules-display-kpicard",
    docs: {
      description: { component: "KPI Card using the supplied title, value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard title="Your upcoming commute" value="sample" detail="Adyar · 8:15 AM" tone="info" />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard title="Your upcoming commute" value="sample" detail="Adyar · 8:15 AM" tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard\n  title="Your upcoming commute"\n  value="sample"\n  detail="Adyar · 8:15 AM"\n  tone="neutral"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard\n  title="Your upcoming commute"\n  value="sample"\n  detail="Adyar · 8:15 AM"\n  tone="success"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard\n  title="Your upcoming commute"\n  value="sample"\n  detail="Adyar · 8:15 AM"\n  tone="warning"\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="KPICard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KPICard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "value", expression: '"sample"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { KPICard } from "@orrb/pulse";',
      setup: "",
      code: '<KPICard title="Your upcoming commute" value="sample" detail="Adyar · 8:15 AM" tone="error" />',
    },
  },
};
