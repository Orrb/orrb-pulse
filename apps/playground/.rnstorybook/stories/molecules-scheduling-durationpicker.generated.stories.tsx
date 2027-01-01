import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/DurationPicker",
  id: "molecules-scheduling-durationpicker",
  component: getFixture("DurationPicker").component,
  args: {
    ...{ min: 5, max: 240, step: 5 },
    ...getFixture("DurationPicker").props,
  },
  argTypes: {
    minutes: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: number) => void", required: true },
      table: { category: "Events", type: { summary: "(v: number) => void" } },
    },
    min: {
      control: "number",
      description: "Smallest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "5" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "240" },
      },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "5" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-scheduling-durationpicker",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DurationPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DurationPicker",
      fields: [
        { name: "minutes", expression: "42" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { min: "5", max: "240", step: "5" },
      imports: 'import { DurationPicker } from "@orrb/pulse";',
      setup: "",
      code: "<DurationPicker minutes={42} onChange={() => undefined} />",
    },
  },
};
