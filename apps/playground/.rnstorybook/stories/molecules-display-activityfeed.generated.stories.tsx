import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/ActivityFeed",
  id: "molecules-display-activityfeed",
  component: getFixture("ActivityFeed").component,
  args: { ...{}, ...getFixture("ActivityFeed").props },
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
    pulseDocId: "molecules-display-activityfeed",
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
  render: (args) => <InteractiveExample name="ActivityFeed" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActivityFeed",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","title":"Your upcoming commute"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ActivityFeed } from "@orrb/pulse";',
      setup: "",
      code: '<ActivityFeed items={[{"id":"example-1","title":"Your upcoming commute"}]} />',
    },
  },
};
