import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Scheduling/ScheduleTimeline",
  id: "organisms-additions-scheduletimeline",
  component: getFixture("ScheduleTimeline").component,
  args: { ...{}, ...getFixture("ScheduleTimeline").props },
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
    pulseDocId: "organisms-additions-scheduletimeline",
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
  render: (args) => <InteractiveExample name="ScheduleTimeline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScheduleTimeline",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","title":"Your upcoming commute"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ScheduleTimeline } from "@orrb/pulse";',
      setup: "",
      code: '<ScheduleTimeline items={[{"id":"example-1","title":"Your upcoming commute"}]} />',
    },
  },
};
