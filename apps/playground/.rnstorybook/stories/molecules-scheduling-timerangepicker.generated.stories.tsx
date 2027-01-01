import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/TimeRangePicker",
  id: "molecules-scheduling-timerangepicker",
  component: getFixture("TimeRangePicker").component,
  args: { ...{}, ...getFixture("TimeRangePicker").props },
  argTypes: {
    start: {
      control: "date",
      description: "",
      type: { name: "other", value: "Date", required: true },
      table: { type: { summary: "Date" } },
    },
    end: {
      control: "date",
      description: "",
      type: { name: "other", value: "Date", required: true },
      table: { type: { summary: "Date" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(start: Date, end: Date) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(start: Date, end: Date) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-scheduling-timerangepicker",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TimeRangePicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TimeRangePicker",
      fields: [
        { name: "start", expression: 'new Date("2027-01-04T08:15:00")' },
        { name: "end", expression: 'new Date("2027-01-04T08:15:00")' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TimeRangePicker } from "@orrb/pulse";',
      setup: "",
      code: '<TimeRangePicker\n  start={new Date("2027-01-04T08:15:00")}\n  end={new Date("2027-01-04T08:15:00")}\n  onChange={() => undefined}\n/>',
    },
  },
};
