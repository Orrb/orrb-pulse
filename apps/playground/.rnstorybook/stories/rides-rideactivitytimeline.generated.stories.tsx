import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideActivityTimeline",
  id: "rides-rideactivitytimeline",
  component: getFixture("RideActivityTimeline").component,
  args: { ...{}, ...getFixture("RideActivityTimeline").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; title: string; detail?: string; time?: string; complete?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; title: string; detail?: string; time?: string; complete?: boolean; }[]",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-rideactivitytimeline",
    docs: {
      description: {
        component:
          "Compatibility name for Timeline. Uses the shared component implementation.",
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
    <InteractiveExample name="RideActivityTimeline" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RideActivityTimeline",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","title":"Your upcoming commute"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideActivityTimeline } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideActivityTimeline items={[{"id":"example-1","title":"Your upcoming commute"}]} />',
    },
  },
};
