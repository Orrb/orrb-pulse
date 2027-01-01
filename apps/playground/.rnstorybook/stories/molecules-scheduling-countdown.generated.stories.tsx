import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/Countdown",
  id: "molecules-scheduling-countdown",
  component: getFixture("Countdown").component,
  args: { ...{}, ...getFixture("Countdown").props },
  argTypes: {
    until: {
      control: "date",
      description: "",
      type: { name: "other", value: "Date", required: true },
      table: { type: { summary: "Date" } },
    },
    onComplete: {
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
    pulseDocId: "molecules-scheduling-countdown",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Countdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Countdown",
      fields: [
        { name: "until", expression: 'new Date("2027-01-04T08:15:00")' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { Countdown } from "@orrb/pulse";',
      setup: "",
      code: '<Countdown until={new Date("2027-01-04T08:15:00")} />',
    },
  },
};
