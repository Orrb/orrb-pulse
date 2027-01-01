import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/WeekView",
  id: "molecules-scheduling-weekview",
  component: getFixture("WeekView").component,
  args: { ...{ locale: "en-IN" }, ...getFixture("WeekView").props },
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
    pulseDocId: "molecules-scheduling-weekview",
    docs: {
      description: {
        component:
          "Compatibility name for CalendarStrip. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="WeekView" args={args} />,
  parameters: {
    pulseUsage: {
      name: "WeekView",
      fields: [
        { name: "value", expression: 'new Date("2027-01-04T08:15:00")' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { locale: '"en-IN"' },
      imports: 'import { WeekView } from "@orrb/pulse";',
      setup: "",
      code: '<WeekView value={new Date("2027-01-04T08:15:00")} onChange={() => undefined} />',
    },
  },
};
