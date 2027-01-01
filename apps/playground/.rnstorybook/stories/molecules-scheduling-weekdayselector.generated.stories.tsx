import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/WeekdaySelector",
  id: "molecules-scheduling-weekdayselector",
  component: getFixture("WeekdaySelector").component,
  args: { ...{ locale: "en-IN" }, ...getFixture("WeekdaySelector").props },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "number[]", required: true },
      table: { type: { summary: "number[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: number[]) => void", required: true },
      table: { category: "Events", type: { summary: "(v: number[]) => void" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"en-IN"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-scheduling-weekdayselector",
    docs: {
      description: { component: "Weekday Selector using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="WeekdaySelector" args={args} />,
  parameters: {
    pulseUsage: {
      name: "WeekdaySelector",
      fields: [
        { name: "value", expression: "[50]" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { locale: '"en-IN"' },
      imports: 'import { WeekdaySelector } from "@orrb/pulse";',
      setup: "",
      code: "<WeekdaySelector value={[50]} onChange={() => undefined} />",
    },
  },
};
