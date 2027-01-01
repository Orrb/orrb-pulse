import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Gestures/SwipeableRow",
  id: "atoms-interactions-swipeablerow",
  component: getFixture("SwipeableRow").component,
  args: { ...{}, ...getFixture("SwipeableRow").props },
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
    pulseDocId: "atoms-interactions-swipeablerow",
    docs: {
      description: { component: "Swipeable Row using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SwipeableRow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwipeableRow",
      fields: [
        { name: "actionLabel", expression: '"Continue"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SwipeableRow } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SwipeableRow\n  actionLabel="Continue"\n  onAction={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</SwipeableRow>',
    },
  },
};
