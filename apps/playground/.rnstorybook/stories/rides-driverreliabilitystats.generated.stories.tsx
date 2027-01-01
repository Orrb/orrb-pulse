import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/DriverReliabilityStats",
  id: "rides-driverreliabilitystats",
  component: getFixture("DriverReliabilityStats").component,
  args: { ...{}, ...getFixture("DriverReliabilityStats").props },
  argTypes: {
    completed: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onTimePercent: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { category: "Events", type: { summary: "number" } },
    },
    cancellations: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-driverreliabilitystats",
    docs: {
      description: { component: "Three equally spaced reliability metrics." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="DriverReliabilityStats" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DriverReliabilityStats",
      fields: [
        { name: "completed", expression: "126" },
        { name: "onTimePercent", expression: "98" },
        { name: "cancellations", expression: "0" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DriverReliabilityStats } from "@orrb/pulse-rides";',
      setup: "",
      code: "<DriverReliabilityStats completed={126} onTimePercent={98} cancellations={0} />",
    },
  },
};
export const Example1: Story = {
  name: "Unavailable metrics",
  args: { onTimePercent: -1, completed: -1, cancellations: -1 },
  render: (args) => (
    <InteractiveExample name="DriverReliabilityStats" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DriverReliabilityStats",
      fields: [
        { name: "completed", expression: "126" },
        { name: "onTimePercent", expression: "98" },
        { name: "cancellations", expression: "0" },
      ],
      explicit: ["onTimePercent", "completed", "cancellations"],
      defaults: {},
      imports: 'import { DriverReliabilityStats } from "@orrb/pulse-rides";',
      setup: "",
      code: "<DriverReliabilityStats completed={-1} onTimePercent={-1} cancellations={-1} />",
    },
  },
};
export const Example2: Story = {
  name: "Large counts",
  args: { completed: 12000, cancellations: 345 },
  render: (args) => (
    <InteractiveExample name="DriverReliabilityStats" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DriverReliabilityStats",
      fields: [
        { name: "completed", expression: "126" },
        { name: "onTimePercent", expression: "98" },
        { name: "cancellations", expression: "0" },
      ],
      explicit: ["completed", "cancellations"],
      defaults: {},
      imports: 'import { DriverReliabilityStats } from "@orrb/pulse-rides";',
      setup: "",
      code: "<DriverReliabilityStats completed={12000} onTimePercent={98} cancellations={345} />",
    },
  },
};
export const Example3: Story = {
  name: "Hindi",
  args: { locale: "hi-IN" },
  render: (args) => (
    <InteractiveExample name="DriverReliabilityStats" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DriverReliabilityStats",
      fields: [
        { name: "completed", expression: "126" },
        { name: "onTimePercent", expression: "98" },
        { name: "cancellations", expression: "0" },
      ],
      explicit: ["locale"],
      defaults: {},
      imports: 'import { DriverReliabilityStats } from "@orrb/pulse-rides";',
      setup: "",
      code: '<DriverReliabilityStats completed={126} onTimePercent={98} cancellations={0} locale="hi-IN" />',
    },
  },
};
