import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/SeatLayout",
  id: "rides-seatlayout",
  component: getFixture("SeatLayout").component,
  args: { ...{}, ...getFixture("SeatLayout").props },
  argTypes: {
    selected: {
      control: false,
      description: "Shows the selected state.",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    seats: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; available: boolean; }[]",
        required: true,
      },
      table: { type: { summary: "{ id: string; available: boolean; }[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string[]) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string[]) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-seatlayout",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SeatLayout" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SeatLayout",
      fields: [
        { name: "seats", expression: '[{"id":"example-1","available":false}]' },
        { name: "selected", expression: '["sample"]' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SeatLayout } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SeatLayout\n  seats={[{"id":"example-1","available":false}]}\n  selected={["sample"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
