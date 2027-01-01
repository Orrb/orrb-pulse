import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Ride management/RideStatusTracker",
  id: "rides-ridestatustracker",
  component: getFixture("RideStatusTracker").component,
  args: { ...{}, ...getFixture("RideStatusTracker").props },
  argTypes: {
    steps: {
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
    pulseDocId: "rides-ridestatustracker",
    docs: {
      description: {
        component: "Displays trip progress using supplied status information.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideStatusTracker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideStatusTracker",
      fields: [
        {
          name: "steps",
          expression: '[{"id":"example-1","title":"Your upcoming commute"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideStatusTracker } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideStatusTracker steps={[{"id":"example-1","title":"Your upcoming commute"}]} />',
    },
  },
};
