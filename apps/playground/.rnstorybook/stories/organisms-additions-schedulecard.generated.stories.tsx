import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/ScheduleCard",
  id: "organisms-additions-schedulecard",
  component: getFixture("ScheduleCard").component,
  args: { ...{}, ...getFixture("ScheduleCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    date: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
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
    pulseDocId: "organisms-additions-schedulecard",
    docs: {
      description: { component: "Schedule Card using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ScheduleCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScheduleCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "date", expression: '"2027-01-04"' },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ScheduleCard } from "@orrb/pulse";',
      setup: "",
      code: '<ScheduleCard\n  title="Your upcoming commute"\n  date="2027-01-04"\n  detail="Adyar · 8:15 AM"\n  onPress={() => undefined}\n/>',
    },
  },
};
