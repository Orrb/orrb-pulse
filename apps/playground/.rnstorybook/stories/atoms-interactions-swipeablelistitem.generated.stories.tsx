import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Gestures/SwipeableListItem",
  id: "atoms-interactions-swipeablelistitem",
  component: getFixture("SwipeableListItem").component,
  args: { ...{}, ...getFixture("SwipeableListItem").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    actionLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onAction: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-swipeablelistitem",
    docs: {
      description: {
        component:
          "Compatibility name for SwipeableRow. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SwipeableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwipeableListItem",
      fields: [
        { name: "actionLabel", expression: '"Continue"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SwipeableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SwipeableListItem\n  actionLabel="Continue"\n  onAction={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</SwipeableListItem>',
    },
  },
};
