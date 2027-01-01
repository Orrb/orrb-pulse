import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Scheduling/RideFrequencySelector",
  id: "rides-ridefrequencyselector",
  component: getFixture("RideFrequencySelector").component,
  args: { ...{}, ...getFixture("RideFrequencySelector").props },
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
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridefrequencyselector",
    docs: {
      description: {
        component:
          "Compatibility name for WeekdaySelector. Uses the shared component implementation.",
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
    <InteractiveExample name="RideFrequencySelector" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideFrequencySelector",
      fields: [
        { name: "value", expression: "[50]" },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideFrequencySelector } from "@orrb/pulse-rides";',
      setup: "",
      code: "<RideFrequencySelector value={[50]} onChange={() => undefined} />",
    },
  },
};
