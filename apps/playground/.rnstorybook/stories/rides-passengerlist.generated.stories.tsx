import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/PassengerList",
  id: "rides-passengerlist",
  component: getFixture("PassengerList").component,
  args: { ...{}, ...getFixture("PassengerList").props },
  argTypes: {
    passengers: {
      control: false,
      description: "",
      type: { name: "other", value: "ProfileProps[]", required: true },
      table: { type: { summary: "ProfileProps[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-passengerlist",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PassengerList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PassengerList",
      fields: [{ name: "passengers", expression: '[{"name":"Ananya Rao"}]' }],
      explicit: [],
      defaults: {},
      imports: 'import { PassengerList } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerList passengers={[{"name":"Ananya Rao"}]} />',
    },
  },
};
