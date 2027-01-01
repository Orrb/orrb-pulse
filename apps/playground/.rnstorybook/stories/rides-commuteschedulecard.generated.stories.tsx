import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Scheduling/CommuteScheduleCard",
  id: "rides-commuteschedulecard",
  component: getFixture("CommuteScheduleCard").component,
  args: { ...{}, ...getFixture("CommuteScheduleCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    schedule: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onEdit: {
      control: false,
      description: "",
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
    pulseDocId: "rides-commuteschedulecard",
    docs: {
      description: {
        component:
          "Compatibility name for RecurringRideCard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="CommuteScheduleCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CommuteScheduleCard",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "schedule", expression: '"Example schedule"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CommuteScheduleCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CommuteScheduleCard title="Your upcoming commute" schedule="Example schedule" />',
    },
  },
};
