import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/TimePicker",
  id: "molecules-scheduling-timepicker",
  component: getFixture("TimePicker").component,
  args: { ...{}, ...getFixture("TimePicker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    value: {
      control: "date",
      description: "Current value supplied to the component.",
      type: { name: "other", value: "Date", required: true },
      table: { type: { summary: "Date" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(date: Date) => void", required: true },
      table: { category: "Events", type: { summary: "(date: Date) => void" } },
    },
    min: {
      control: "date",
      description: "Smallest allowed value.",
      type: { name: "other", value: "Date | undefined", required: false },
      table: { type: { summary: "Date | undefined" } },
    },
    max: {
      control: "date",
      description: "Largest allowed value.",
      type: { name: "other", value: "Date | undefined", required: false },
      table: { type: { summary: "Date | undefined" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    mode: {
      control: "select",
      options: ["date", "time"],
      description: "",
      type: { name: "enum", value: ["date", "time"], required: false },
      table: { type: { summary: '"date" | "time" | undefined' } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-scheduling-timepicker",
    docs: { description: { component: "Selects a time." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TimePicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TimePicker",
      fields: [
        { name: "value", expression: 'new Date("2027-01-04T08:15:00")' },
        { name: "onChange", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TimePicker } from "@orrb/pulse";',
      setup: "",
      code: '<TimePicker\n  value={new Date("2027-01-04T08:15:00")}\n  onChange={() => undefined}\n  label="Book ride"\n/>',
    },
  },
};
