import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/Timeline",
  id: "molecules-display-timeline",
  component: getFixture("Timeline").component,
  args: { ...{}, ...getFixture("Timeline").props },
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
    pulseDocId: "molecules-display-timeline",
    docs: {
      description: {
        component: "Displays ordered events or activity milestones.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Timeline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Timeline",
      fields: [
        {
          name: "items",
          expression: '[{"id":"example-1","title":"Your upcoming commute"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { Timeline } from "@orrb/pulse";',
      setup: "",
      code: '<Timeline items={[{"id":"example-1","title":"Your upcoming commute"}]} />',
    },
  },
};
