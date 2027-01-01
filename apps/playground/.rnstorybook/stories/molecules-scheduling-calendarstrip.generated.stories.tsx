import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/CalendarStrip",
  id: "molecules-scheduling-calendarstrip",
  component: getFixture("CalendarStrip").component,
  args: { ...{ locale: "en-IN" }, ...getFixture("CalendarStrip").props },
  argTypes: {
    value: {
      control: "date",
      description: "Current value supplied to the component.",
      type: { name: "other", value: "Date", required: true },
      table: { type: { summary: "Date" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: Date) => void", required: true },
      table: { category: "Events", type: { summary: "(v: Date) => void" } },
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
    pulseDocId: "molecules-scheduling-calendarstrip",
    docs: {
      description: { component: "Calendar Strip using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CalendarStrip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CalendarStrip",
      fields: [
        { name: "value", expression: 'new Date("2027-01-04T08:15:00")' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { locale: '"en-IN"' },
      imports: 'import { CalendarStrip } from "@orrb/pulse";',
      setup: "",
      code: '<CalendarStrip value={new Date("2027-01-04T08:15:00")} onChange={() => undefined} />',
    },
  },
};
