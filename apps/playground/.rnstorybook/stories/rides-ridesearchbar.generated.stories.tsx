import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RideSearchBar",
  id: "rides-ridesearchbar",
  component: getFixture("RideSearchBar").component,
  args: { ...{}, ...getFixture("RideSearchBar").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onSubmit: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridesearchbar",
    docs: {
      description: { component: "Ride Search Bar using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideSearchBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideSearchBar",
      fields: [
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
        { name: "onSubmit", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideSearchBar } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideSearchBar value="sample" onChange={() => undefined} onSubmit={() => undefined} />',
    },
  },
};
